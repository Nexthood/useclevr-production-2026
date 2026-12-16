import { NextResponse } from "next/server";

import { uploadCSV } from "@/app/actions/upload";
import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { MAX_UPLOAD_ROWS } from "@/lib/upload/upload-security";
import { requireClevrSyncAccess } from "@/services/clevrsync/access";
import {
  createClevrSyncRun,
  googleSheetPreviewToCsvFile,
  parseGoogleSpreadsheetId,
  previewGoogleSheet,
  updateClevrSyncConnector,
} from "@/services/clevrsync";
import { requireGoogleSheetsConnector, withGoogleSheetsAccess } from "@/services/clevrsync/google-auth-store";
import { clevrSyncGoogleError, clevrSyncSessionExpired } from "@/services/clevrsync/google-errors";
import { claimGoogleConnectorLease, getClevrSyncDatasetLink, releaseGoogleConnectorLease } from "@/services/clevrsync/sync-engine";

export const dynamic = "force-dynamic";

function getDatasetDashboardRedirect(datasetId?: string | null) {
  return datasetId ? `/app/dashboard?datasetId=${encodeURIComponent(datasetId)}` : null;
}

function buildClevrSyncSyncResponse({
  run,
  uploadResult,
  datasetId,
}: {
  run: Awaited<ReturnType<typeof createClevrSyncRun>>;
  uploadResult: Awaited<ReturnType<typeof uploadCSV>>;
  datasetId?: string | null;
}) {
  const redirectUrl =
    uploadResult.redirectTo ||
    uploadResult.redirectUrl ||
    getDatasetDashboardRedirect(datasetId);

  return {
    sync: run,
    upload: uploadResult,
    datasetId,
    redirectUrl,
    redirectTo: redirectUrl,
  };
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return clevrSyncSessionExpired();

    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);

    const body = await request.json().catch(() => null);
    const connectorId = typeof body?.connectorId === "string" ? body.connectorId.trim() : "";
    if (!connectorId) {
      return NextResponse.json({ code: "connector_required", error: "Connector is required." }, { status: 400 });
    }

    return await syncGoogleSheets(body, session.user.id, connectorId);
  } catch (error) {
    return clevrSyncGoogleError(error);
  }
}

async function syncGoogleSheets(body: Record<string, unknown>, userId: string, connectorId: string) {
  await requireGoogleSheetsConnector(userId, connectorId);
  const lease = await claimGoogleConnectorLease(userId, connectorId, "googleSyncLease", 300_000);
  if (!lease) {
    return NextResponse.json({ code: "sync_in_progress", error: "A sync is already running." }, { status: 409 });
  }

  try {
    const { connector } = lease;
    const sourceMeta = connector.sourceMeta;
    const spreadsheetId = parseGoogleSpreadsheetId(String(body.spreadsheetId || sourceMeta.spreadsheetId || ""));
    const worksheetName =
      typeof body.worksheetName === "string"
        ? body.worksheetName
        : typeof sourceMeta.worksheetName === "string"
          ? sourceMeta.worksheetName
          : null;
    const preview = await withGoogleSheetsAccess(connector, (accessToken) =>
      previewGoogleSheet({ accessToken, spreadsheetId, worksheetName, previewRowLimit: MAX_UPLOAD_ROWS }),
    );
    if (preview.rowCount > MAX_UPLOAD_ROWS) {
      return NextResponse.json(
        { code: "sync_row_limit", error: `The worksheet exceeds the ${MAX_UPLOAD_ROWS} row limit.` },
        { status: 422 },
      );
    }
    // The existing run can recover links from connectors whose metadata was replaced by Preview.
    // The reserved ID keeps a first sync retry on the same dataset after a process restart.
    const existingDatasetId = typeof sourceMeta.datasetId === "string"
      ? sourceMeta.datasetId
      : (await getClevrSyncDatasetLink(userId, connectorId))?.datasetId;
    const uploadFormData = new FormData();
    uploadFormData.set("file", googleSheetPreviewToCsvFile(preview));
    uploadFormData.set("uploadMode", "standard");
    uploadFormData.set("dataset_type", "standard");
    uploadFormData.set("uploadSource", "clevrsync");
    uploadFormData.set("clevrsync_connector_type", connector.type);
    uploadFormData.set("business_model", "generic");
    uploadFormData.set("clevrsync_dataset_id", existingDatasetId || `ds_${connectorId}`);

    const uploadResult = await uploadCSV(uploadFormData);
    const datasetId = uploadResult.datasetId ?? existingDatasetId;
    const run = await createClevrSyncRun({
      userId,
      connectorId,
      preview,
      status: uploadResult.success ? "completed" : "failed",
      datasetId,
      error: uploadResult.error ?? null,
    });
    if (uploadResult.success) {
      await updateClevrSyncConnector({
        userId,
        connectorId,
        syncLeaseId: lease.id,
        displayName: `Google Sheets: ${preview.googleSheets?.spreadsheetName || "Spreadsheet"}`,
        sourceMeta: {
          spreadsheetId,
          spreadsheetName: preview.googleSheets?.spreadsheetName,
          worksheetName: preview.googleSheets?.worksheetName,
          datasetId,
          lastSuccessfulSync: run.lastSync.toISOString(),
          lastError: null,
        },
      });
    }

    return NextResponse.json(
      {
        ...buildClevrSyncSyncResponse({ run, uploadResult, datasetId }),
        ...(uploadResult.success ? {} : { code: "sync_failed" }),
      },
      { status: uploadResult.success ? 200 : 422 },
    );
  } finally {
    await releaseGoogleConnectorLease(userId, connectorId, "googleSyncLease", lease.id);
  }
}
