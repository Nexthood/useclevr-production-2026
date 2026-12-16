"use server";

import { debugError, debugLog } from "@/lib/utils/debug";

import {
  parseCSVString,
  parseCSVStreaming,
  computePrecomputedMetrics,
  type AggregatedMetrics,
} from "@/lib/data/csvLoader";
const PREVIEW_ROW_COUNT = 100;
import { auth } from "@/lib/auth/auth";
import { normalizePublicAuthBaseUrl } from "@/lib/auth/redirect-origin";
import { isBuiltinUserId } from "@/lib/auth/builtin-users";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { generateBusinessIntelligence } from "@/lib/business/business-intelligence-engine";
import {
  getDatasetCategoryFromUpload,
  getUploadCategoryCandidate,
} from "@/lib/data/dataset-category";
import { getBusinessModelRedirect, resolveBusinessModel } from "@/lib/data/business-model";
import { getDb } from "@/lib/db";
import { datasetRows, datasets } from "@/lib/db/schema";
import {
  finalizeCredits,
  releaseCredits,
  reserveCredits,
} from "@/lib/billing/credit-engine";
import { FEATURE_CREDIT_COSTS } from "@/lib/billing/feature-costs";
import {
  deriveDatasetSource,
  normalizeDatasetSource,
} from "@/lib/data/dataset-source";

const STANDARD_UPLOAD_ANALYSIS_CREDITS = FEATURE_CREDIT_COSTS.STANDARD_UPLOAD_ANALYSIS;
import { buildUploadCreditLimitInlineMessage } from "@/lib/billing/upload-credit-messaging";
import { getAnalystCreditUsage } from "@/lib/usage/analyst-credits";
import { isTemporaryUploadFileName, temporaryUploadFileMessage } from "@/lib/upload/temporary-files";
import {
  MAX_UPLOAD_ROWS,
  assertStandardUploadFile,
  sanitizeUploadFileNameForLog,
  uploadValidationErrorPayload,
} from "@/lib/upload/upload-security";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";

interface CsvRow {
  [key: string]: string | number | boolean | null;
}

type UploadCSVResult = {
  success: boolean;
  error?: string;
  datasetId?: string;
  datasetName?: string;
  datasetType?: string;
  businessModel?: string;
  rowsProcessed?: number;
  columnsDetected?: number;
  analysisStatus?: string;
  redirectUrl?: string;
  redirectTo?: string;
  fileName?: string;
  preview?: { headers: string[]; rows: CsvRow[] };
  profitabilityResult?: any;
  usage?: {
    limitReached?: boolean;
    analysisCount?: number | null;
    total?: number | null;
    availableCredits?: number | null;
    reservedCredits?: number | null;
    usedCredits?: number | null;
    remainingCredits?: number | null;
    subscriptionTier?: string;
    unlimited?: boolean;
    unlimitedLabel?: string | null;
  };
  requiredCredits?: number;
  step?: string;
  demoCreditsRemaining?: number;
};

type UploadAuthContext = {
  user: {
    id: string;
    email?: string | null;
    role?: string | null;
  };
};

const UPLOAD_STAGES = {
  AUTH_CHECKED: "auth_checked",
  FORMDATA_VALIDATED: "formdata_validated",
  FILE_VALIDATED: "file_validated",
  FILE_PARSED: "file_parsed",
  DATASET_CREATED: "dataset_created",
  ROWS_PROCESSED: "rows_processed",
  ANALYSIS_CREATED_OR_QUEUED: "analysis_created_or_queued",
  CREDITS_DEDUCTED: "credits_deducted",
  REQUEST_RECEIVED: "request_received",
} as const;

async function executeWithRetry<T>(
  operation: () => Promise<T>,
  operationName: string,
  maxRetries: number = 3,
  delayMs: number = 2000,
): Promise<T> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      debugLog(`[DB] ${operationName} - Attempt ${attempt}/${maxRetries}`);
      const result = await operation();
      debugLog(`[DB] ${operationName} - Success on attempt ${attempt}`);
      return result;
    } catch (error: any) {
      debugError(`[DB] ${operationName} - Attempt ${attempt} failed:`, error.message);

      if (attempt === maxRetries) {
        debugError(`[DB] ${operationName} - All ${maxRetries} attempts failed`);
        throw error;
      }

      debugLog(`[DB] ${operationName} - Retrying in ${delayMs}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw new Error(`${operationName} failed after ${maxRetries} attempts`);
}

function isDatabaseConnectionError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return /can't reach database|connection|connect|econnrefused|etimedout|timeout|fetch failed|socket|neon/i.test(
    message,
  );
}

function parseStringArrayField(formData: FormData, key: string) {
  const rawValue = formData.get(key);
  if (typeof rawValue !== "string" || rawValue.trim().length === 0) return [];
  try {
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string" && value.length > 0)
      : [];
  } catch {
    return [];
  }
}

function numberFormField(formData: FormData, key: string) {
  const value = Number(formData.get(key));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * Authoritative upload-source persistence for file-based uploads. The explicit
 * form source (ClevrSync connector type) wins, then the ClevrSync marker, then
 * the immutable original file metadata. Nothing is inferred beyond that.
 * Profitability paired uploads pass the original source-file names so the
 * internal CSV transport never overwrites user-facing provenance.
 */
function resolveUploadDatasetSource(
  formData: FormData,
  input: { uploadSource: string; fileName: string; datasetType: string; originalFileNames?: string[] },
) {
  const explicit = normalizeDatasetSource(
    String(formData.get("dataset_source") || formData.get("datasetSource") || ""),
  );
  if (explicit) return explicit;

  const clevrSyncConnectorType = normalizeDatasetSource(
    String(formData.get("clevrsync_connector_type") || formData.get("clevrsyncConnectorType") || ""),
  );
  if (input.uploadSource === "clevrsync") {
    return clevrSyncConnectorTypeIn(clevrSyncConnectorType) ?? "clevrsync";
  }

  return deriveDatasetSource({
    uploadSource: input.uploadSource,
    datasetType: input.datasetType,
    fileName: input.fileName,
    originalFileNames: input.originalFileNames,
  });
}

function profitabilityOriginalFileNames(profitabilityData: any) {
  if (!Array.isArray(profitabilityData?.sourceFiles)) return [];
  return profitabilityData.sourceFiles
    .map((file: any) => (file && typeof file.name === "string" ? file.name : ""))
    .filter((name: string) => name.trim().length > 0);
}

function clevrSyncConnectorTypeIn(value: string | null) {
  return value === "google_sheets" || value === "excel" ? value : null;
}

function sourceRowsFromProfitabilityData(profitabilityData: any) {
  if (!Array.isArray(profitabilityData?.sourceFiles)) return 0;
  return profitabilityData.sourceFiles.reduce((total: number, file: any) => {
    const rowCount = Number(file?.rowCount);
    return total + (Number.isFinite(rowCount) && rowCount > 0 ? rowCount : 0);
  }, 0);
}

async function cleanupCreatedUploadDataset(db: NonNullable<ReturnType<typeof getDb>>, datasetId: string) {
  await db.transaction(async (tx) => {
    await tx.delete(datasetRows).where(eq(datasetRows.datasetId, datasetId));
    await tx.delete(datasets).where(eq(datasets.id, datasetId));
  });
}

/**
 * Upload CSV file and store in database
 */
export async function uploadCSV(
  formData: FormData,
  authContext?: UploadAuthContext,
): Promise<UploadCSVResult> {
  try {
    const fail = (
      step: string,
      error: string,
      extra: Partial<UploadCSVResult> = {},
    ): UploadCSVResult => ({
      success: false as const,
      step,
      error,
      ...extra,
    });

    const db = getDb();
    if (!db) {
      return fail(
        UPLOAD_STAGES.DATASET_CREATED,
        "DB_UNAVAILABLE|Database is not configured. Please set DATABASE_URL and try again.",
      );
    }

    // Check authentication
    let session;
    try {
      session = authContext ?? await auth();
    } catch (authError) {
      return fail(
        UPLOAD_STAGES.AUTH_CHECKED,
        `AUTH_CHECK_FAILED|${authError instanceof Error ? authError.message : "Unable to check your session."}`,
      );
    }
    const sessionUserId = session?.user?.id;
    if (!sessionUserId) {
      return fail(
        UPLOAD_STAGES.AUTH_CHECKED,
        "Unauthorized|Please sign in before uploading a dataset.",
      );
    }

    debugLog(
      "[UPLOAD] Session:",
      session ? { userId: session.user?.id, email: session.user?.email } : null,
    );
    debugLog("[UPLOAD] FormData keys:", Array.from(formData.keys()));

    const envDemoMode = process.env.DEMO_MODE === "true";

    debugLog("[UPLOAD] ========== DEBUG MODE CHECK ==========");
    debugLog("[UPLOAD] process.env.DEMO_MODE:", process.env.DEMO_MODE);
    debugLog("[UPLOAD] envDemoMode (process.env.DEMO_MODE === 'true'):", envDemoMode);
    debugLog("[UPLOAD] sessionUserId:", sessionUserId);
    debugLog("[UPLOAD] ======================================");

    const fileType = getUploadCategoryCandidate(formData);
    const uploadCategory = getDatasetCategoryFromUpload(fileType);
    const isProfitabilityUpload = uploadCategory === "profitability";
    const uploadFile = formData.get("file") as File | null;
    debugLog("[UPLOAD] fileType:", fileType);
    debugLog("[UPLOAD] dataset category:", uploadCategory);
    debugLog("[UPLOAD] isProfitabilityUpload:", isProfitabilityUpload);
    debugLog("[UPLOAD] file received:", uploadFile instanceof File);

    if (!uploadFile) {
      return fail(UPLOAD_STAGES.FILE_VALIDATED, "No file provided");
    }

    const uploadSource = String(formData.get("uploadSource") || "").trim()
    const isClevrSyncGeneratedFile =
      uploadSource === "clevrsync" &&
      typeof formData.get("clevrsync_connector_type") === "string" &&
      Boolean(String(formData.get("clevrsync_connector_type") || "").trim())
    const uploadValidationOptions = isClevrSyncGeneratedFile
      ? { source: "clevrsync", trustedFileName: true }
      : { source: "standard-upload" }

    try {
      await assertStandardUploadFile(uploadFile, uploadValidationOptions)
    } catch (error) {
      const payload = uploadValidationErrorPayload(error, "UPLOAD_FILE_TYPE_INVALID");
      return fail(UPLOAD_STAGES.FILE_VALIDATED, `${payload.code}|${payload.message}`);
    }

    if (isTemporaryUploadFileName(uploadFile.name)) {
      return fail(
        UPLOAD_STAGES.FILE_VALIDATED,
        `TEMPORARY_FILE_REJECTED|${temporaryUploadFileMessage()}`,
      );
    }

    // Explicit demo mode may bypass persistence only for non-built-in profitability uploads.
    const shouldUseDemoMode =
      envDemoMode && !isBuiltinUserId(sessionUserId) && isProfitabilityUpload;

    if (shouldUseDemoMode) {
      debugLog("[UPLOAD] === DEMO MODE - Using non-persistent profitability flow ===");
      const file = uploadFile;
      if (file) {
        const fileName = file.name.toLowerCase();
        const isExcel = fileName.endsWith(".xlsx") || fileName.endsWith(".xls");
        debugLog("[UPLOAD] file received:", {
          name: sanitizeUploadFileNameForLog(file.name),
          size: file.size,
          type: file.type,
          isExcel,
        });

        if (isExcel) {
          const arrayBuffer = await file.arrayBuffer();
          const uint8Array = new Uint8Array(arrayBuffer);
          const workbook = require("xlsx").read(uint8Array, { type: "array" });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const json = require("xlsx").utils.sheet_to_json(worksheet, { header: 1 }) as any[][];
          const headers = (json[0] || []) as string[];
          debugLog("[UPLOAD] Excel parsed");
          debugLog("[UPLOAD] columns detected:", headers);
          debugLog("[UPLOAD] row count detected:", json.length - 1);
        } else {
          const text = await file.text();
          const parsed = parseCSVString(text);
          const headers = parsed.columns;
          debugLog("[UPLOAD] CSV parsed");
          debugLog("[UPLOAD] columns detected:", headers);
          debugLog("[UPLOAD] row count detected:", parsed.rowCount);
        }
      }
      debugLog("[UPLOAD] profitability analysis started");

      const profitabilityDataStr = formData.get("profitabilityData") as string;
      let profitabilityData = null;
      if (profitabilityDataStr) {
        try {
          profitabilityData = JSON.parse(profitabilityDataStr);
          debugLog("[UPLOAD] profitability metrics calculated:", {
            hasRevenue: profitabilityData?.hasRevenue,
            hasExpenses: profitabilityData?.hasExpenses,
            totalRevenue: profitabilityData?.totalRevenue,
            totalExpenses: profitabilityData?.totalExpenses,
          });
        } catch (e) {
          debugLog("[UPLOAD] Could not parse profitabilityData:", e);
        }
      }

      debugLog("[UPLOAD] AI/explanation layer called: false");
      debugLog("[UPLOAD] result saved: non-persistent demo profitability result");
      debugLog("[UPLOAD] Demo mode - returning demo result (no DB insert)");
      return {
        success: true,
        datasetId: `demo_${Date.now()}`,
        redirectTo: `/app/upload`, // Stay on same page, component handles result
        profitabilityResult: profitabilityData, // Return actual result data
        preview: {
          headers: ["Revenue", "Expenses", "Profit", "Margin"],
          rows: [
            {
              Revenue: profitabilityData?.totalRevenue || 0,
              Expenses: profitabilityData?.totalExpenses || 0,
              Profit: profitabilityData?.profit || 0,
              Margin: profitabilityData?.margin || 0,
            },
          ],
        },
      };
    }

    // For standard uploads (non-profitability), proceed with normal database insert
    // Even in demo mode, standard uploads should create actual dataset records
    debugLog("[UPLOAD] Standard upload mode - proceeding with database insert");

    let effectiveUserId = sessionUserId;
    debugLog("[UPLOAD] Authenticated user:", effectiveUserId);

    await requireBuiltinUserRecord(effectiveUserId);

    debugLog("[UPLOAD] FINAL effectiveUserId:", effectiveUserId);

    if (effectiveUserId) {
      debugLog("[UPLOAD] CHOSEN PATH: real-db-insert");
      debugLog("[UPLOAD] FINAL USER ID IS REAL - proceeding with Dataset insert");
    }

    if (!effectiveUserId) {
      return fail(UPLOAD_STAGES.AUTH_CHECKED, "User ID not found. Please sign in again.");
    }

    let uploadUsage = await getAnalystCreditUsage(
      effectiveUserId,
      session?.user?.role,
      session?.user?.email ?? null,
    );

    const file = uploadFile;

    const rowLimit = MAX_UPLOAD_ROWS;
    debugLog("[UPLOAD] Row limit for user:", rowLimit);

    // Use streaming parser to handle large files efficiently
    // For small files within limit, we still get full data
    // For files exceeding limit, we get preview rows + aggregated metrics
    let parseResult;
    try {
      parseResult = await parseCSVStreaming(file, rowLimit, undefined, uploadValidationOptions);
    } catch (parseError) {
      debugError("[UPLOAD] File parsing failed:", parseError);
      const payload = uploadValidationErrorPayload(parseError, "FILE_PROCESSING_ERROR");
      return fail(
        UPLOAD_STAGES.FILE_PARSED,
        `${payload.code}|${payload.message}`,
      );
    }

    if (parseResult.columns.length === 0) {
      return fail(UPLOAD_STAGES.FILE_PARSED, "File contains no data or has invalid format");
    }

    const headers = parseResult.columns;
    const totalRowCount = parseResult.rowCount;

    debugLog("[UPLOAD] File parsed");
    debugLog("[UPLOAD] columns detected:", headers);
    debugLog("[UPLOAD] row count detected:", totalRowCount);
    debugLog("[UPLOAD] exceeds limit:", parseResult.exceedsLimit);

    // Determine storage mode:
    // - profitability: store only summary
    // - streaming mode (large file within limit): store preview rows + aggregated metrics
    // - regular: store full data
    const useStreamingMode = rowLimit > 0 && totalRowCount > rowLimit / 2;

    // For streaming mode, we have all rows within limit
    // For regular mode, we also have all rows
    // The streaming parser returns allRows when within limit
    const streamedRows = parseResult.previewRows;
    let previewRows: CsvRow[] = [];
    let aggregatedMetrics: AggregatedMetrics | null = parseResult.aggregatedMetrics;
    let allRows: CsvRow[] = [];

    if (useStreamingMode) {
      // Large file within limit - store preview + aggregated metrics
      previewRows = streamedRows.slice(0, PREVIEW_ROW_COUNT) as CsvRow[];
      debugLog("[UPLOAD] Using streaming mode - storing preview rows + metrics");
    } else {
      // Small/medium file - store all rows
      allRows = streamedRows as CsvRow[];
      previewRows = streamedRows.slice(0, PREVIEW_ROW_COUNT) as CsvRow[];
    }

    // Compute aggregated metrics if not already computed
    if (!aggregatedMetrics && allRows.length > 0) {
      aggregatedMetrics = computePrecomputedMetrics(allRows, headers);
    }

    const requestedProfitabilityAnalysisId = String(
      formData.get("profitability_analysis_id") ||
      formData.get("profitabilityAnalysisId") ||
      "",
    ).trim();
    const requestedClevrSyncDatasetId = String(formData.get("clevrsync_dataset_id") || "").trim();
    const isClevrSyncDatasetRefresh =
      !isProfitabilityUpload &&
      formData.get("uploadSource") === "clevrsync" &&
      /^ds_[A-Za-z0-9_-]+$/.test(requestedClevrSyncDatasetId);
    const datasetId = isProfitabilityUpload && requestedProfitabilityAnalysisId
      ? requestedProfitabilityAnalysisId
      : isClevrSyncDatasetRefresh
        ? requestedClevrSyncDatasetId
        : `ds_${Date.now()}_${uuidv4().slice(0, 8)}`;
    const datasetName = file.name.replace(/\.(csv|xlsx|xls)$/i, "");
    let uploadCreditOperationId: string | null = null;
    let uploadReservedCredits = 0;
    const existingClevrSyncDatasetBeforeCredit = isClevrSyncDatasetRefresh
      ? await db.query.datasets.findFirst({
          where: and(eq(datasets.id, datasetId), eq(datasets.userId, effectiveUserId)),
          columns: { id: true },
        })
      : null;
    const shouldBypassClevrSyncRefreshCredits = Boolean(existingClevrSyncDatasetBeforeCredit);
    const shouldChargeUploadCredits = !uploadUsage.unlimited && !shouldBypassClevrSyncRefreshCredits;

    if (uploadUsage.unlimited) {
      debugLog("[UPLOAD] Credit reservation bypassed for unlimited role");
    } else if (shouldBypassClevrSyncRefreshCredits) {
      debugLog("[UPLOAD] Credit reservation bypassed for ClevrSync dataset refresh");
    } else {
      const profitabilityRole = String(
        formData.get("profitability_file_role") ||
        formData.get("profitabilityFileRole") ||
        "",
      ).trim();
      const clevrSyncRefreshOperationId = `upload:${effectiveUserId}:${datasetId}:clevrsync:${Date.now()}`;
      const operationId = isProfitabilityUpload
        ? `upload:${effectiveUserId}:${datasetId}:${profitabilityRole || file.name}:${Date.now()}`
        : isClevrSyncDatasetRefresh
          ? clevrSyncRefreshOperationId
        : `upload:${effectiveUserId}:${datasetId}`;
      const uploadIdempotencyKey = isProfitabilityUpload
        ? `upload:${effectiveUserId}:${datasetId}:${profitabilityRole || file.name}`
        : isClevrSyncDatasetRefresh
          ? clevrSyncRefreshOperationId
        : `upload:${effectiveUserId}:${datasetId}`;
      // Upload + the standard initial analysis form one billable feature: the
      // full 10-credit cost is reserved once here and internal processing
      // belonging to the same standard analysis never debits separately.
      const reservation = await reserveCredits({
        userId: effectiveUserId,
        operationId,
        idempotencyKey: uploadIdempotencyKey,
        feature: "standard_upload_analysis",
        source: "upload",
        role: session?.user?.role ?? null,
        email: session?.user?.email ?? null,
        metadata: {
          datasetId,
          fileName: file.name,
          rowCount: totalRowCount,
          datasetType: uploadCategory,
          businessModel: resolveBusinessModel({
            explicit: formData.get("business_model") as string | null,
            uploadSource: fileType || uploadCategory,
            datasetType: uploadCategory,
            columns: headers,
            datasetName,
          }),
        },
      });

      if (!reservation.success) {
        uploadUsage = await getAnalystCreditUsage(
          effectiveUserId,
          session?.user?.role,
          session?.user?.email ?? null,
        );
        const availableForMessage = uploadUsage.availableCredits ?? 0;
        const limitForMessage = uploadUsage.total ?? 2;
        const errorMessage = availableForMessage > 0
          ? `UPLOAD_CREDITS_EXHAUSTED|Not enough credits|You have ${availableForMessage} credits available. Each upload with its standard analysis uses ${STANDARD_UPLOAD_ANALYSIS_CREDITS} credits.`
          : `UPLOAD_CREDITS_EXHAUSTED|No upload credits available|You have 0 credits available out of ${limitForMessage}. Each upload with its standard analysis uses ${STANDARD_UPLOAD_ANALYSIS_CREDITS} credits.`;
        return fail(
          UPLOAD_STAGES.CREDITS_DEDUCTED,
          errorMessage,
          {
            usage: {
              limitReached: true,
              analysisCount: uploadUsage.usedCredits,
              total: uploadUsage.total,
              availableCredits: uploadUsage.availableCredits,
              reservedCredits: uploadUsage.reservedCredits,
              usedCredits: uploadUsage.usedCredits,
              remainingCredits: uploadUsage.remainingCredits,
              subscriptionTier: uploadUsage.subscriptionTier,
              unlimited: uploadUsage.unlimited,
              unlimitedLabel: uploadUsage.unlimitedLabel,
            },
            requiredCredits: reservation.reservedCredits,
          },
        );
      }

      uploadCreditOperationId = operationId;
      uploadReservedCredits = reservation.reservedCredits;
      uploadUsage = await getAnalystCreditUsage(
        effectiveUserId,
        session?.user?.role,
        session?.user?.email ?? null,
      );
    }

    debugLog("[UPLOAD] Creating dataset:", datasetId, "for user:", effectiveUserId);
    debugLog("[UPLOAD] Total rows:", totalRowCount);

    // Get profitability data if present
    const profitabilityDataStr = formData.get("profitabilityData") as string;

    let profitabilityData = null;
    if (profitabilityDataStr) {
      try {
        profitabilityData = JSON.parse(profitabilityDataStr);
      } catch (e) {
        debugLog("[UPLOAD] Could not parse profitabilityData:", e);
      }
    }

    debugLog("[UPLOAD] profitabilityData:", profitabilityData ? "present" : "none");

    // Check if this is a profitability analysis (has profitability data)
    const isProfitabilityAnalysis = !!profitabilityData;
    const datasetCategory = isProfitabilityAnalysis
      ? "profitability"
      : getDatasetCategoryFromUpload(fileType);
    const datasetType = datasetCategory;
    const explicitUploadSource = String(formData.get("uploadSource") || "").trim();
    const businessModel = resolveBusinessModel({
      explicit: formData.get("business_model") as string | null,
      uploadSource: fileType || datasetCategory,
      datasetType: datasetCategory,
      columns: headers,
      datasetName,
    });
    const datasetSource = isProfitabilityAnalysis
      ? resolveUploadDatasetSource(formData, {
          uploadSource: explicitUploadSource,
          fileName: file.name,
          datasetType: datasetCategory,
          originalFileNames: profitabilityOriginalFileNames(profitabilityData),
        })
      : resolveUploadDatasetSource(formData, {
          uploadSource: explicitUploadSource,
          fileName: file.name,
          datasetType: datasetCategory,
        });
    const profitabilityAnalysisId = String(
      formData.get("profitability_analysis_id") ||
      formData.get("profitabilityAnalysisId") ||
      "",
    ).trim();
    const profitabilityFileRole = String(
      formData.get("profitability_file_role") ||
      formData.get("profitabilityFileRole") ||
      "",
    ).trim();
    const baseAnalysis = {
      dataset_type: datasetCategory,
      datasetCategory,
      datasetType: datasetCategory,
      business_model: businessModel,
      businessModel,
      uploadSource: explicitUploadSource || fileType || datasetCategory,
      source: datasetSource,
      ...(isProfitabilityAnalysis
        ? {
            profitability_analysis_id: profitabilityAnalysisId || datasetId,
            profitabilityAnalysisId: profitabilityAnalysisId || datasetId,
            profitability_file_role: profitabilityFileRole || "combined",
            profitabilityFileRole: profitabilityFileRole || "combined",
          }
        : {}),
    };
    if (isProfitabilityAnalysis) {
      debugLog("[UPLOAD] profitability analysis started");
      debugLog("[UPLOAD] profitability metrics calculated:", {
        hasRevenue: profitabilityData?.hasRevenue,
        hasExpenses: profitabilityData?.hasExpenses,
        totalRevenue: profitabilityData?.totalRevenue,
        totalExpenses: profitabilityData?.totalExpenses,
      });
      debugLog("[UPLOAD] AI/explanation layer called: false");
    }

    // Determine storage mode:
    // - profitability: store only summary
    // - streaming mode (large file within limit): store preview rows + aggregated metrics
    // - regular: store full data
    const useStreamingStorage =
      useStreamingMode && !isProfitabilityAnalysis && aggregatedMetrics !== null;

    // Create dataset
    try {
      const now = new Date();

      // Insert dataset record
      debugLog("[UPLOAD] Inserting dataset...");
      debugLog(
        "[UPLOAD] Storage mode:",
        useStreamingStorage
          ? "streaming (preview + metrics)"
          : isProfitabilityAnalysis
            ? "profitability"
            : "full data",
      );

      // For profitability: store only metadata + summary
      // For streaming mode: store preview rows + aggregated metrics
      // For regular: store full data
      const initialAnalysisStatus = {
        analysisStatus: "processing",
        analysisProgress: 25,
        analysisMessage: "Analysis is still being prepared...",
        analysisError: null,
      };

      const revenueColumns = parseStringArrayField(formData, "revenueColumns");
      const expenseColumns = parseStringArrayField(formData, "expenseColumns");
      const combinedProfitabilityColumns = Array.from(new Set([...revenueColumns, ...expenseColumns, ...headers]));
      const combinedProfitabilityRowCount =
        sourceRowsFromProfitabilityData(profitabilityData) ||
        numberFormField(formData, "revenueRowCount") + numberFormField(formData, "expenseRowCount") ||
        totalRowCount;
      const parentProfitabilityName = profitabilityData?.hasRevenue && profitabilityData?.hasExpenses
        ? "Revenue + Expense Analysis"
        : datasetName;
      const parentProfitabilityFileName = profitabilityData?.hasRevenue && profitabilityData?.hasExpenses
        ? "profitability-analysis"
        : file.name;

      const insertData = isProfitabilityAnalysis
        ? {
            id: datasetId,
            userId: effectiveUserId,
            name: parentProfitabilityName,
            fileName: parentProfitabilityFileName,
            fileSize: file.size,
            rowCount: combinedProfitabilityRowCount,
            columnCount: combinedProfitabilityColumns.length,
            columns: combinedProfitabilityColumns,
            data: [],
            columnTypes: {},
            datasetType,
            businessModel,
            source: datasetSource,
            status: "ready",
            ...initialAnalysisStatus,
            analysis: { ...baseAnalysis, profitability: profitabilityData },
            precomputedMetrics: profitabilityData
              ? {
                  totalRevenue: profitabilityData.totalRevenue,
                  totalExpenses: profitabilityData.totalExpenses,
                  cogs: profitabilityData.cogs,
                  operatingExpenses: profitabilityData.operatingExpenses,
                  interestExpense: profitabilityData.interestExpense,
                  taxExpense: profitabilityData.taxExpense,
                  grossProfit: profitabilityData.grossProfit,
                  operatingProfit: profitabilityData.operatingProfit,
                  netProfit: profitabilityData.netProfit,
                  profit: profitabilityData.netProfit,
                  grossMargin: profitabilityData.grossMargin,
                  operatingMargin: profitabilityData.operatingMargin,
                  netMargin: profitabilityData.netMargin,
                  margin: profitabilityData.netMargin,
                  expenseCategories: profitabilityData.expenseCategories,
                  topCostCategories: profitabilityData.expenseCategories,
                  revenueByProduct: profitabilityData.revenueByProduct,
                  revenueByRegion: profitabilityData.revenueByRegion,
                  revenueByMonth: profitabilityData.revenueByMonth,
                  reportingPeriod: profitabilityData.reportingPeriod,
                  revenueGrowth: profitabilityData.revenueGrowth,
                  revenueGrowthDetails: profitabilityData.revenueGrowthDetails,
                  periodTrends: profitabilityData.periodTrends,
                  departmentComparison: profitabilityData.departmentComparison,
                  matchKey: profitabilityData.matchKey,
                  dataConfidence: profitabilityData.dataConfidence,
                  dataQualityNotes: profitabilityData.dataQualityNotes,
                  missingColumns: profitabilityData.missingColumns,
                  unavailableMetrics: profitabilityData.unavailableMetrics,
                  metricSources: profitabilityData.metricSources,
                  periodComparison: profitabilityData.periodComparison,
                  hasBothFiles: profitabilityData.hasBothFiles,
                  hasRevenue: profitabilityData.hasRevenue,
                  hasExpenses: profitabilityData.hasExpenses,
                  status: profitabilityData.status,
                  statusLabel: profitabilityData.statusLabel,
                  profitabilityAnalysisId: profitabilityData.profitabilityAnalysisId || profitabilityAnalysisId || datasetId,
                  profitability_analysis_id: profitabilityData.profitabilityAnalysisId || profitabilityAnalysisId || datasetId,
                  profitabilityFileRole: profitabilityFileRole || profitabilityData.fileRole || "combined",
                  profitability_file_role: profitabilityFileRole || profitabilityData.fileRole || "combined",
                  sourceFiles: profitabilityData.sourceFiles,
                }
              : null,
            columnMapping: {
              profitabilityAnalysisId: profitabilityData?.profitabilityAnalysisId || profitabilityAnalysisId || datasetId,
              profitabilityFileRole: profitabilityFileRole || profitabilityData?.fileRole || "combined",
              sourceFiles: profitabilityData?.sourceFiles,
            },
            createdAt: now,
            updatedAt: now,
          }
        : useStreamingStorage
          ? {
              // Streaming mode - store preview rows + aggregated metrics
              id: datasetId,
              userId: effectiveUserId,
              name: datasetName,
              fileName: file.name,
              fileSize: file.size,
              rowCount: totalRowCount,
              columnCount: headers.length,
              columns: headers,
              data: previewRows, // Store only preview rows
              columnTypes: {},
              datasetType,
              businessModel,
              source: datasetSource,
              status: "ready",
              ...initialAnalysisStatus,
              analysis: { ...baseAnalysis, streamingMode: true },
              precomputedMetrics: aggregatedMetrics,
              createdAt: now,
              updatedAt: now,
            }
          : {
              // Regular dataset - store full data
              id: datasetId,
              userId: effectiveUserId,
              name: datasetName,
              fileName: file.name,
              fileSize: file.size,
              rowCount: totalRowCount,
              columnCount: headers.length,
              columns: headers,
              data: allRows,
              columnTypes: {},
              datasetType,
              businessModel,
              source: datasetSource,
              status: "ready",
              ...initialAnalysisStatus,
              analysis: baseAnalysis,
              precomputedMetrics: aggregatedMetrics,
              createdAt: now,
              updatedAt: now,
            };

      debugLog("[UPLOAD] Insert values (data length):", insertData.data?.length || 0);

      // PROOF LOGGING: Log exact userId being used for insert
      debugLog("[UPLOAD] ========== PROOF ==========");
      debugLog("[UPLOAD] persistentUpload:", !shouldUseDemoMode);
      debugLog("[UPLOAD] effectiveUserId being used:", effectiveUserId);
      debugLog("[UPLOAD] isProfitabilityAnalysis:", isProfitabilityAnalysis);
      debugLog("[UPLOAD] Will insert into Dataset with userId:", effectiveUserId);
      debugLog("[UPLOAD] ============================");

      const rowBatches: Array<Array<typeof datasetRows.$inferInsert>> = [];
      if (isClevrSyncDatasetRefresh && !useStreamingStorage) {
        const batchSize = 100;
        for (let start = 0; start < allRows.length; start += batchSize) {
          rowBatches.push(allRows.slice(start, start + batchSize).map((data, offset) => ({
            id: `${datasetId}-row-${start + offset}`,
            datasetId,
            rowIndex: start + offset,
            data,
          })));
        }
      }

      try {
        const existingProfitabilityParent = isProfitabilityAnalysis
          ? await db.query.datasets.findFirst({
              where: and(eq(datasets.id, datasetId), eq(datasets.userId, effectiveUserId)),
              columns: { id: true },
            })
          : null;
        const { id: _id, userId: _userId, createdAt: _createdAt, ...updateData } = insertData;
        const datasetOwner = and(eq(datasets.id, datasetId), eq(datasets.userId, effectiveUserId));
        if (isClevrSyncDatasetRefresh) {
          // Replace the dataset and its rows atomically so a failed refresh leaves the prior dataset readable.
          const saveDataset = existingClevrSyncDatasetBeforeCredit
            ? db.update(datasets).set({ ...updateData, updatedAt: now }).where(datasetOwner)
            : db.insert(datasets).values(insertData);
          const clearRows = db.delete(datasetRows).where(eq(datasetRows.datasetId, datasetId));
          const saveRows = rowBatches.map((batch) => db.insert(datasetRows).values(batch));

          if ("batch" in db) {
            await db.batch([saveDataset, clearRows, ...saveRows]);
          } else {
            await db.transaction(async (tx) => {
              if (existingClevrSyncDatasetBeforeCredit) {
                const [updated] = await tx.update(datasets).set({ ...updateData, updatedAt: now })
                  .where(datasetOwner).returning({ id: datasets.id });
                if (!updated) throw new Error("Linked dataset is unavailable.");
                await tx.delete(datasetRows).where(eq(datasetRows.datasetId, datasetId));
              } else {
                await tx.insert(datasets).values(insertData);
              }
              for (const batch of rowBatches) await tx.insert(datasetRows).values(batch);
            });
          }
        } else if (existingProfitabilityParent) {
          await executeWithRetry(
            () =>
              (db as any).update(datasets).set({ ...updateData, updatedAt: now }).where(datasetOwner),
            "Update profitability parent analysis",
          );
          debugLog("[UPLOAD] Profitability parent analysis updated with", combinedProfitabilityRowCount, "source rows");
        } else {
          await executeWithRetry(
            () => (db as any).insert(datasets).values(insertData),
            "Insert dataset",
          );
          debugLog("[UPLOAD] Dataset created with", isProfitabilityAnalysis ? combinedProfitabilityRowCount : totalRowCount, "rows");
        }
        debugLog("[UPLOAD] dataset saved:", datasetId);
        if (isProfitabilityAnalysis) {
          debugLog("[UPLOAD] result saved:", datasetId);
        }
      } catch (insertErr) {
        if (uploadCreditOperationId) {
          await releaseCredits(uploadCreditOperationId, "dataset_insert_failed");
        }
        debugError("[UPLOAD] DATASET INSERT FAILED:", insertErr);
        debugError(
          "[UPLOAD] DATASET INSERT ERROR:",
          insertErr instanceof Error ? insertErr.message : String(insertErr),
        );
        return fail(
          UPLOAD_STAGES.DATASET_CREATED,
          isDatabaseConnectionError(insertErr)
            ? "DB_UNAVAILABLE|Database connection failed while saving the dataset. Please try again."
            : isProfitabilityAnalysis
              ? "DATABASE_INSERT_ERROR|Could not save profitability analysis. Please try again."
              : "DATABASE_INSERT_ERROR|Could not save dataset. Please try again.",
        );
      }

      // Also write rows to datasetRows so the detail page can paginate them
      // Skip this for streaming mode (preview rows stored in dataset.data) and profitability
      try {
        if (!isClevrSyncDatasetRefresh && !isProfitabilityAnalysis && !useStreamingStorage && allRows.length > 0) {
          const BATCH_SIZE = 100;
          for (let i = 0; i < allRows.length; i += BATCH_SIZE) {
            const batch = allRows.slice(i, i + BATCH_SIZE);
            const rowValues = batch.map((row: Record<string, unknown>, j: number) => ({
              id: `${datasetId}-row-${i + j}`,
              datasetId,
              rowIndex: i + j,
              data: row,
            }));
            await executeWithRetry(
              () => (db as any).insert(datasetRows).values(rowValues),
              `Insert datasetRows batch ${i / BATCH_SIZE + 1}`,
            );
          }
          debugLog("[UPLOAD] Wrote", allRows.length, "rows to datasetRows");
        } else if (useStreamingStorage) {
          debugLog(
            "[UPLOAD] Streaming mode - preview rows stored in dataset.data, skipping datasetRows",
          );
        }
      } catch (rowErr) {
        if (uploadCreditOperationId) {
          await releaseCredits(uploadCreditOperationId, "dataset_row_insert_failed");
        }
        if (!isClevrSyncDatasetRefresh) {
          await cleanupCreatedUploadDataset(db, datasetId).catch((cleanupError) => {
            debugError("[UPLOAD] DATASET CLEANUP AFTER ROW INSERT FAILED:", cleanupError);
          });
        }
        debugError("[UPLOAD] ROW INSERT FAILED:", rowErr);
        debugError(
          "[UPLOAD] ROW INSERT ERROR:",
          rowErr instanceof Error ? rowErr.message : String(rowErr),
        );
        return fail(
          UPLOAD_STAGES.ROWS_PROCESSED,
          isDatabaseConnectionError(rowErr)
            ? "DB_UNAVAILABLE|Database connection failed while processing dataset rows. Please try again."
            : "DATABASE_INSERT_ERROR|Could not process dataset rows. Please try again.",
        );
      }

      try {
        const rowsForBusinessIntelligence = (
          isProfitabilityAnalysis ? previewRows : useStreamingStorage ? previewRows : allRows
        ) as Record<string, unknown>[];
        if (!isProfitabilityAnalysis && rowsForBusinessIntelligence.length > 0) {
          try {
            debugLog("[UPLOAD] Running Business Intelligence Engine Phase 1:", datasetId);
            const businessIntelligence = await generateBusinessIntelligence({
              rows: rowsForBusinessIntelligence,
              columns: headers,
              datasetId,
              datasetName,
              userId: effectiveUserId,
            });
            const existingAnalysis = (insertData.analysis || {}) as Record<string, unknown>;
            await executeWithRetry(
              () =>
                (db as any)
                  .update(datasets)
                  .set({
                    analysis: {
                      ...existingAnalysis,
                      business_intelligence: businessIntelligence,
                    },
                    aiInsights: businessIntelligence,
                    analysisStatus: "ready",
                    analysisProgress: 100,
                    analysisMessage: "Analysis is ready.",
                    analysisError: null,
                    updatedAt: new Date(),
                  })
                  .where(eq(datasets.id, datasetId)),
              "Save Business Intelligence Engine output",
            );
            debugLog("[UPLOAD] Business Intelligence Engine completed:", {
              datasetId,
              healthScore: businessIntelligence.healthScore.overall,
              risks: businessIntelligence.risks.length,
              opportunities: businessIntelligence.opportunities.length,
            });
          } catch (biError) {
            debugError("[UPLOAD] Business Intelligence Engine failed:", biError);
            await executeWithRetry(
              () =>
                (db as any)
                  .update(datasets)
                  .set({
                    analysisStatus: "ready",
                    analysisProgress: 100,
                    analysisMessage:
                      "Dataset uploaded. Automatic insights can be refreshed from the analysis page.",
                    analysisError:
                      biError instanceof Error
                        ? biError.message.slice(0, 500)
                        : "Business Intelligence Engine failed.",
                    updatedAt: new Date(),
                  })
                  .where(eq(datasets.id, datasetId)),
              "Save Business Intelligence Engine failure status",
            ).catch(() => {});
          }
        } else {
          await executeWithRetry(
            () =>
              (db as any)
                .update(datasets)
                .set({
                  analysisStatus: "ready",
                  analysisProgress: 100,
                  analysisMessage: "Dataset uploaded. Analysis is ready.",
                  analysisError: null,
                  updatedAt: new Date(),
                })
                .where(eq(datasets.id, datasetId)),
            "Save dataset ready status",
          ).catch(() => {});
        }
      } catch (analysisErr) {
        debugError("[UPLOAD] ANALYSIS STATUS UPDATE FAILED:", analysisErr);
        await executeWithRetry(
          () =>
            (db as any)
              .update(datasets)
              .set({
                analysisStatus: "ready",
                analysisProgress: 100,
                analysisMessage:
                  "Dataset uploaded. Automatic insights can be refreshed from the analysis page.",
                analysisError:
                  analysisErr instanceof Error
                    ? analysisErr.message.slice(0, 500)
                    : "AI analysis pending.",
                updatedAt: new Date(),
              })
              .where(eq(datasets.id, datasetId)),
          "Save fallback analysis status",
        ).catch(() => {});
      }
    } catch (err) {
      if (typeof uploadCreditOperationId === "string") {
        await releaseCredits(uploadCreditOperationId, "dataset_create_failed");
      }
      debugError("[UPLOAD] Database error:", err);
      debugError("[UPLOAD] Error stack:", err instanceof Error ? err.stack : "No stack");
      debugError("[UPLOAD] Error message:", err instanceof Error ? err.message : String(err));

      // Return sanitized error - never expose internal details
      return fail(
        UPLOAD_STAGES.DATASET_CREATED,
        isDatabaseConnectionError(err)
          ? "DB_UNAVAILABLE|Database connection failed while creating the dataset. Please try again."
          : "DATASET_CREATE_ERROR|Could not create the dataset. Please try again.",
      );
    }

    // Revalidate datasets page and module pages
    revalidatePath("/app/datasets");
    revalidatePath("/app/retail");
    revalidatePath("/app/accountancy");
    revalidatePath("/app/profitability");
    revalidatePath("/app/prebookkeeping");

    // Fire suggestion regeneration (best-effort, non-blocking)
    try {
      const origin = normalizePublicAuthBaseUrl(
        process.env.AUTH_URL ||
          process.env.NEXTAUTH_URL ||
          process.env.NEXT_PUBLIC_APP_URL ||
          "http://localhost:8080",
      );
      fetch(`${origin}/api/suggestions/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ datasetId }),
      }).catch(() => {});
    } catch {
      // Suggestion refresh is best-effort
    }

    debugLog("[UPLOAD] Dataset created successfully:", datasetId);

    const previewRowsToReturn = useStreamingStorage ? previewRows : allRows.slice(0, 5);

    if (shouldChargeUploadCredits && uploadCreditOperationId) {
      const finalized = await finalizeCredits({
        operationId: uploadCreditOperationId,
        actualCredits: uploadReservedCredits,
        metadata: { datasetId, rowCount: totalRowCount, datasetType: datasetCategory, businessModel },
      });
      if (!finalized.success) {
        if (!existingClevrSyncDatasetBeforeCredit) {
          await cleanupCreatedUploadDataset(db, datasetId).catch((cleanupError) => {
            debugError("[UPLOAD] DATASET CLEANUP AFTER CREDIT FINALIZATION FAILED:", cleanupError);
          });
        }
        await releaseCredits(uploadCreditOperationId, "dataset_upload_credit_finalization_failed");
        return fail(
          UPLOAD_STAGES.CREDITS_DEDUCTED,
          "CREDIT_SETTLEMENT_ERROR|The dataset could not be saved with a finalized upload credit. Please try again.",
        );
      }
      uploadUsage = await getAnalystCreditUsage(
        effectiveUserId,
        session?.user?.role,
        session?.user?.email ?? null,
      );
    }

    return {
      success: true,
      datasetId: datasetId,
      datasetName: datasetName || file.name,
      datasetType: datasetCategory,
      businessModel,
      rowsProcessed: totalRowCount,
      columnsDetected: headers.length,
      analysisStatus: "ready",
      redirectUrl: getBusinessModelRedirect({ datasetType: datasetCategory, businessModel, datasetId }),
      redirectTo: getBusinessModelRedirect({ datasetType: datasetCategory, businessModel, datasetId }),
      fileName: file.name,
      preview: {
        headers,
        rows: previewRowsToReturn,
      },
      profitabilityResult: profitabilityData || undefined,
      usage: {
        limitReached: uploadUsage.limitReached,
        analysisCount: uploadUsage.usedCredits,
        total: uploadUsage.total,
        availableCredits: uploadUsage.availableCredits,
        reservedCredits: uploadUsage.reservedCredits,
        usedCredits: uploadUsage.usedCredits,
        remainingCredits: uploadUsage.remainingCredits,
        subscriptionTier: uploadUsage.subscriptionTier,
        unlimited: uploadUsage.unlimited,
        unlimitedLabel: uploadUsage.unlimitedLabel,
      },
    };
  } catch (error) {
    debugError("Upload error:", error);
    debugError("Error stack:", error instanceof Error ? error.stack : "No stack");

    const errorMessage = error instanceof Error ? error.message : "Failed to upload file";
    debugError("Error message:", errorMessage);

    if (errorMessage.includes("Can't reach database") || errorMessage.includes("ECONNREFUSED")) {
      return {
        success: false,
        step: UPLOAD_STAGES.DATASET_CREATED,
        error: "DB_UNAVAILABLE|Database connection failed. Please try again.",
      };
    }

    if (
      errorMessage.includes("FileReaderSync") ||
      errorMessage.includes("FileReader") ||
      errorMessage.includes("xlsx")
    ) {
      debugError("[UPLOAD] File processing error (internal):", errorMessage);
      return {
        success: false,
        step: UPLOAD_STAGES.FILE_PARSED,
        error:
          "FILE_PROCESSING_ERROR|Unable to process the uploaded file. Please try again with a different file format.",
      };
    }

    return {
      success: false,
      step: UPLOAD_STAGES.REQUEST_RECEIVED,
      error: `UNEXPECTED_UPLOAD_ERROR|Unexpected upload failure. Check server logs for the detailed error.`,
    };
  }
}

/**
 * Get dataset by ID with preview data
 */
export async function getDataset(datasetId: string) {
  try {
    const db = getDb();
    if (!db) {
      return { error: "Database connection is unavailable" };
    }

    const session = await auth();
    if (!session?.user?.id) {
      return { error: "Unauthorized" };
    }

    const dataset = await db.query.datasets.findFirst({
      where: and(eq(datasets.id, datasetId), eq(datasets.userId, session.user.id)),
    });

    if (!dataset) {
      return { error: "Dataset not found" };
    }

    return dataset;
  } catch (error) {
    debugError("Error fetching dataset:", error);
    return { error: "Failed to fetch dataset" };
  }
}
