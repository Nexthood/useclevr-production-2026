import { createHash } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

import { getDb } from "@/lib/db";
import {
  clevrSyncConnectors,
  clevrSyncConnectorTypes,
  clevrSyncRuns,
  datasets,
  type ClevrSyncConnectorStatus,
  type ClevrSyncConnectorType,
  type ClevrSyncStatus,
} from "@/lib/db/schema";
import type { ClevrSyncPreview, CreateClevrSyncConnectorInput } from "@/services/clevrsync/types";

export function isClevrSyncConnectorType(value: unknown): value is ClevrSyncConnectorType {
  return (
    typeof value === "string" && clevrSyncConnectorTypes.includes(value as ClevrSyncConnectorType)
  );
}

export function isConnectorTypeAvailable(type: ClevrSyncConnectorType) {
  return type === "google_sheets";
}

export function buildColumnMapping(preview: Pick<ClevrSyncPreview, "columns">) {
  return Object.fromEntries(preview.columns.map((column) => [column.originalName, column.name]));
}

export async function createClevrSyncConnector(input: CreateClevrSyncConnectorInput) {
  const db = getRequiredDb();
  const now = new Date();
  const displayName = input.displayName?.trim() || defaultDisplayName(input.type);
  const connector = {
    id: `cs_conn_${uuidv4()}`,
    userId: input.userId,
    organizationId: input.organizationId?.trim() || input.userId,
    type: input.type,
    status: "connected" as const,
    displayName,
    sourceMeta: input.sourceMeta ?? {},
    accessTokenEncrypted: null,
    refreshTokenEncrypted: null,
    tokenExpiresAt: null,
    providerAccountLabel: null,
    createdAt: now,
    updatedAt: now,
  };

  await db.insert(clevrSyncConnectors).values(connector);
  return connector;
}

export async function createGoogleSheetsConnector(
  input: CreateClevrSyncConnectorInput & {
    accessTokenEncrypted: string;
    refreshTokenEncrypted?: string | null;
    tokenExpiresAt?: Date | null;
  },
) {
  const db = getRequiredDb();
  const now = new Date();
  const organizationId = input.organizationId?.trim() || input.userId;
  const ownerKey = createHash("sha256").update(JSON.stringify([input.userId, organizationId])).digest("hex");
  const connector = {
    id: `cs_conn_${ownerKey}`,
    userId: input.userId,
    organizationId,
    type: "google_sheets" as const,
    status: "connected" as const,
    displayName: input.displayName?.trim() || "Google Sheets",
    sourceMeta: input.sourceMeta ?? {},
    accessTokenEncrypted: input.accessTokenEncrypted,
    refreshTokenEncrypted: input.refreshTokenEncrypted ?? null,
    tokenExpiresAt: input.tokenExpiresAt ?? null,
    providerAccountLabel: null,
    createdAt: now,
    updatedAt: now,
  };

  const [stored] = await db.insert(clevrSyncConnectors).values(connector)
    .onConflictDoUpdate({
      target: clevrSyncConnectors.id,
      set: {
        status: connector.status,
        accessTokenEncrypted: connector.accessTokenEncrypted,
        ...(connector.refreshTokenEncrypted ? { refreshTokenEncrypted: connector.refreshTokenEncrypted } : {}),
        tokenExpiresAt: connector.tokenExpiresAt,
        sourceMeta: sql`(${clevrSyncConnectors.sourceMeta} - 'googleRefreshLease') || ${JSON.stringify(connector.sourceMeta)}::jsonb`,
        updatedAt: now,
      },
      setWhere: and(
        ownedGoogleConnector(input.userId, connector.id),
        eq(clevrSyncConnectors.organizationId, organizationId),
      ),
    })
    .returning();
  if (!stored) throw new Error("Unable to save Google connection.");
  return sanitizeConnector(stored);
}

// Prefer the existing link if an older reconnect created a second connector.
const googleConnectorOrder = [
  desc(sql`${clevrSyncConnectors.sourceMeta}->>'datasetId' IS NOT NULL`),
  desc(sql`${clevrSyncConnectors.sourceMeta}->>'spreadsheetId' IS NOT NULL`),
  desc(clevrSyncConnectors.updatedAt),
];

export function ownedGoogleConnector(userId: string, connectorId: string) {
  return and(
    eq(clevrSyncConnectors.userId, userId),
    eq(clevrSyncConnectors.id, connectorId),
    eq(clevrSyncConnectors.type, "google_sheets"),
  );
}

export async function getClevrSyncDatasetLink(userId: string, connectorId: string) {
  const db = getRequiredDb();
  const [link] = await db.select({
    datasetId: clevrSyncRuns.datasetId,
    lastSuccessfulSync: clevrSyncRuns.lastSync,
  }).from(clevrSyncRuns)
    .innerJoin(datasets, and(eq(datasets.id, clevrSyncRuns.datasetId), eq(datasets.userId, userId)))
    .where(and(
      eq(clevrSyncRuns.connectorId, connectorId),
      eq(clevrSyncRuns.userId, userId),
      eq(clevrSyncRuns.status, "completed"),
    ))
    .orderBy(desc(clevrSyncRuns.lastSync))
    .limit(1);
  return link;
}

type Lease = "googleRefreshLease" | "googleSyncLease";

export async function claimGoogleConnectorLease(
  userId: string, connectorId: string, kind: Lease, durationMs: number,
) {
  const db = getRequiredDb();
  const id = uuidv4();
  const [connector] = await db.update(clevrSyncConnectors)
    .set({
      sourceMeta: sql`${clevrSyncConnectors.sourceMeta} || jsonb_build_object(
        ${kind}::text, jsonb_build_object('id', ${id}::text,
          'until', extract(epoch from clock_timestamp()) * 1000 + ${durationMs}::integer))`,
    })
    .where(and(
      ownedGoogleConnector(userId, connectorId),
      sql`coalesce((${clevrSyncConnectors.sourceMeta}->${kind}::text->>'until')::numeric, 0)
        <= extract(epoch from clock_timestamp()) * 1000`,
    ))
    .returning();
  return connector ? { id, connector } : null;
}

export function googleConnectorLeaseMatches(kind: Lease, id: string) {
  return sql`${clevrSyncConnectors.sourceMeta}->${kind}::text->>'id' = ${id}`;
}

export async function releaseGoogleConnectorLease(
  userId: string, connectorId: string, kind: Lease, id: string,
) {
  await getRequiredDb().update(clevrSyncConnectors)
    .set({ sourceMeta: sql`${clevrSyncConnectors.sourceMeta} - ${kind}::text` })
    .where(and(ownedGoogleConnector(userId, connectorId), googleConnectorLeaseMatches(kind, id)));
}

export async function listClevrSyncConnectors(userId: string) {
  const db = getRequiredDb();
  const connectors = await db.query.clevrSyncConnectors.findMany({
    where: eq(clevrSyncConnectors.userId, userId),
    orderBy: googleConnectorOrder,
  });
  return connectors.map(sanitizeConnector);
}

export async function getOwnedClevrSyncConnector(userId: string, connectorId: string) {
  const db = getRequiredDb();
  return db.query.clevrSyncConnectors.findFirst({
    where: and(eq(clevrSyncConnectors.id, connectorId), eq(clevrSyncConnectors.userId, userId)),
  });
}

export async function getNewestOwnedGoogleSheetsConnector(userId: string) {
  const db = getRequiredDb();
  return db.query.clevrSyncConnectors.findFirst({
    where: and(
      eq(clevrSyncConnectors.userId, userId),
      eq(clevrSyncConnectors.type, "google_sheets"),
    ),
    orderBy: googleConnectorOrder,
  });
}

export async function getOwnedClevrSyncConnectorForApi(userId: string, connectorId: string) {
  const connector = await getOwnedClevrSyncConnector(userId, connectorId);
  return connector ? sanitizeConnector(connector) : null;
}

export async function updateClevrSyncConnector(input: {
  userId: string;
  connectorId: string;
  status?: ClevrSyncConnectorStatus;
  sourceMeta?: Record<string, unknown>;
  displayName?: string;
  accessTokenEncrypted?: string | null;
  refreshTokenEncrypted?: string | null;
  tokenExpiresAt?: Date | null;
  providerAccountLabel?: string | null;
  syncLeaseId?: string;
}) {
  const db = getRequiredDb();
  const now = new Date();
  const updates = {
    ...(input.status ? { status: input.status } : {}),
    ...(input.sourceMeta ? { sourceMeta: sql`${clevrSyncConnectors.sourceMeta} || ${JSON.stringify(input.sourceMeta)}::jsonb` } : {}),
    ...(input.displayName ? { displayName: input.displayName } : {}),
    ...(Object.prototype.hasOwnProperty.call(input, "accessTokenEncrypted")
      ? { accessTokenEncrypted: input.accessTokenEncrypted }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(input, "refreshTokenEncrypted")
      ? { refreshTokenEncrypted: input.refreshTokenEncrypted }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(input, "tokenExpiresAt")
      ? { tokenExpiresAt: input.tokenExpiresAt }
      : {}),
    ...(Object.prototype.hasOwnProperty.call(input, "providerAccountLabel")
      ? { providerAccountLabel: input.providerAccountLabel }
      : {}),
    updatedAt: now,
  };

  const [updated] = await db
    .update(clevrSyncConnectors)
    .set(updates)
    .where(
      and(
        eq(clevrSyncConnectors.id, input.connectorId),
        eq(clevrSyncConnectors.userId, input.userId),
        input.syncLeaseId ? googleConnectorLeaseMatches("googleSyncLease", input.syncLeaseId) : undefined,
      ),
    )
    .returning();
  return updated ? sanitizeConnector(updated) : null;
}

export async function createClevrSyncRun(input: {
  userId: string;
  connectorId: string;
  preview: Pick<ClevrSyncPreview, "columns" | "rowCount">;
  status: ClevrSyncStatus;
  datasetId?: string | null;
  error?: string | null;
}) {
  const db = getRequiredDb();
  const now = new Date();
  const run = {
    id: `cs_sync_${uuidv4()}`,
    connectorId: input.connectorId,
    userId: input.userId,
    lastSync: now,
    rowCount: input.preview.rowCount,
    columnMapping: buildColumnMapping(input.preview),
    status: input.status,
    datasetId: input.datasetId ?? null,
    error: input.error ?? null,
    createdAt: now,
    updatedAt: now,
  };

  await db.insert(clevrSyncRuns).values(run);
  return run;
}

export function sanitizeConnector<
  T extends {
    accessTokenEncrypted?: string | null;
    refreshTokenEncrypted?: string | null;
    sourceMeta: Record<string, unknown>;
  },
>(connector: T) {
  const {
    accessTokenEncrypted: _accessTokenEncrypted,
    refreshTokenEncrypted: _refreshTokenEncrypted,
    sourceMeta,
    ...safe
  } = connector;
  const { googleRefreshLease: _refreshLease, googleSyncLease: _syncLease, ...publicMeta } = sourceMeta;
  return { ...safe, sourceMeta: publicMeta };
}

function defaultDisplayName(type: ClevrSyncConnectorType) {
  return type
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getRequiredDb() {
  const db = getDb();
  if (!db) {
    throw new Error("Database is not configured");
  }
  return db;
}
