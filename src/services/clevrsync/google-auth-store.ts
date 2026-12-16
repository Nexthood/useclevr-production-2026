import "server-only";

import { setTimeout as delay } from "node:timers/promises";
import { and, eq, sql } from "drizzle-orm";

import { clevrSyncConnectors } from "@/lib/db/schema";
import {
  GoogleSheetsProviderError,
  getGoogleDriveAccountId,
  refreshGoogleSheetsAccessToken,
  type GoogleSheetsTokenSet,
} from "@/services/clevrsync/connectors/google-sheets";
import {
  claimGoogleConnectorLease,
  createGoogleSheetsConnector,
  getNewestOwnedGoogleSheetsConnector,
  getOwnedClevrSyncConnector,
  getRequiredDb,
  googleConnectorLeaseMatches,
  ownedGoogleConnector,
  releaseGoogleConnectorLease,
  sanitizeConnector,
} from "@/services/clevrsync/sync-engine";
import { decryptClevrSyncToken, encryptClevrSyncToken, StoredClevrSyncTokenError } from "@/services/clevrsync/token-vault";

const REFRESH_LEASE_MS = 15_000;
type GoogleConnector = NonNullable<Awaited<ReturnType<typeof getOwnedClevrSyncConnector>>>;

export async function resolveOwnedGoogleSheetsConnector(userId: string, connectorId?: string | null) {
  if (connectorId) {
    const connector = await getOwnedClevrSyncConnector(userId, connectorId);
    return connector?.type === "google_sheets" ? connector : null;
  }
  return getNewestOwnedGoogleSheetsConnector(userId);
}

export async function requireGoogleSheetsConnector(userId: string, connectorId?: string | null) {
  const connector = await resolveOwnedGoogleSheetsConnector(userId, connectorId);
  if (!connector) {
    throw new GoogleSheetsProviderError(
      connectorId ? "connector_forbidden" : "google_not_connected",
      connectorId ? "Connection unavailable." : "Connect Google Sheets first.",
      connectorId ? 403 : 409,
    );
  }
  return connector;
}

function reconnectRequired() {
  return new GoogleSheetsProviderError("reconnect_required", "Reconnect Google Sheets.", 401);
}

function tokenFields(tokens: GoogleSheetsTokenSet) {
  return {
    accessTokenEncrypted: encryptClevrSyncToken(tokens.accessToken),
    ...(tokens.refreshToken ? { refreshTokenEncrypted: encryptClevrSyncToken(tokens.refreshToken) } : {}),
    tokenExpiresAt: tokens.expiresAt,
    status: "connected" as const,
    updatedAt: new Date(),
  };
}

export async function saveGoogleSheetsAuthorization(
  userId: string, connectorId: string | null | undefined, tokens: GoogleSheetsTokenSet,
) {
  const connector = connectorId
    ? await requireGoogleSheetsConnector(userId, connectorId)
    : await resolveOwnedGoogleSheetsConnector(userId);
  const fields = tokenFields(tokens);
  const scopeMeta = tokens.scope ? { scope: tokens.scope, lastError: null } : { lastError: null };

  if (!connector) {
    if (!tokens.refreshToken) throw reconnectRequired();
    return createGoogleSheetsConnector({
      userId,
      type: "google_sheets",
      sourceMeta: { ...scopeMeta, selectedByUser: true },
      ...fields,
    });
  }

  // If Google omits a refresh token at reconnect, keep the old grant only for the same Google account.
  let verifiedAccessToken: string | null = null;
  if (!tokens.refreshToken) {
    if (!connector.refreshTokenEncrypted) throw reconnectRequired();
    const [existingAccess, newAccount] = await Promise.all([
      withGoogleSheetsAccess(connector, async (accessToken, current) => ({
        account: await getGoogleDriveAccountId(accessToken),
        encryptedAccessToken: current.accessTokenEncrypted,
      })),
      getGoogleDriveAccountId(tokens.accessToken),
    ]);
    if (!newAccount || existingAccess.account !== newAccount) throw reconnectRequired();
    verifiedAccessToken = existingAccess.encryptedAccessToken;
  }

  const [updated] = await getRequiredDb().update(clevrSyncConnectors)
    .set({
      ...fields,
      sourceMeta: sql`(${clevrSyncConnectors.sourceMeta} - 'googleRefreshLease') || ${JSON.stringify(scopeMeta)}::jsonb`,
    })
    .where(and(
      ownedGoogleConnector(userId, connector.id),
      verifiedAccessToken ? eq(clevrSyncConnectors.accessTokenEncrypted, verifiedAccessToken) : undefined,
    ))
    .returning();
  if (!updated) throw reconnectRequired();
  return sanitizeConnector(updated);
}

async function invalidateGrant(connector: GoogleConnector, leaseId?: string) {
  // A concurrent OAuth callback or refresh may already have saved newer credentials.
  await getRequiredDb().update(clevrSyncConnectors)
    .set({
      status: "reconnect_required",
      accessTokenEncrypted: null,
      refreshTokenEncrypted: null,
      tokenExpiresAt: null,
      updatedAt: new Date(),
    })
    .where(and(
      ownedGoogleConnector(connector.userId, connector.id),
      leaseId ? googleConnectorLeaseMatches("googleRefreshLease", leaseId) : undefined,
      sql`${clevrSyncConnectors.accessTokenEncrypted} is not distinct from ${connector.accessTokenEncrypted}::text`,
      sql`${clevrSyncConnectors.refreshTokenEncrypted} is not distinct from ${connector.refreshTokenEncrypted}::text`,
    ));
}

function needsRefresh(connector: GoogleConnector, rejectedToken?: string) {
  if (!connector.accessTokenEncrypted || connector.accessTokenEncrypted === rejectedToken) return true;
  const expiresAt = connector.tokenExpiresAt?.getTime();
  return expiresAt !== undefined && expiresAt <= Date.now() + (connector.refreshTokenEncrypted ? 60_000 : 0);
}

async function getAccess(
  connector: GoogleConnector, rejectedToken?: string,
): Promise<{ connector: GoogleConnector; accessToken: string }> {
  const { userId, id } = connector;
  const deadline = Date.now() + REFRESH_LEASE_MS;
  while (needsRefresh(connector, rejectedToken)) {
    if (!connector.refreshTokenEncrypted) {
      if (connector.accessTokenEncrypted) await invalidateGrant(connector);
      throw reconnectRequired();
    }

    const lease = await claimGoogleConnectorLease(userId, id, "googleRefreshLease", REFRESH_LEASE_MS);
    if (!lease) {
      if (Date.now() >= deadline) {
        throw new GoogleSheetsProviderError("google_temporary_error", "Google Sheets authorization is temporarily unavailable.", 503);
      }
      await delay(150);
      connector = await requireGoogleSheetsConnector(userId, id);
      continue;
    }

    try {
      connector = lease.connector;
      if (!needsRefresh(connector, rejectedToken)) break;
      if (!connector.refreshTokenEncrypted) throw reconnectRequired();
      const tokens = await refreshGoogleSheetsAccessToken(decryptClevrSyncToken(connector.refreshTokenEncrypted));
      const [updated] = await getRequiredDb().update(clevrSyncConnectors)
        .set({
          ...tokenFields(tokens),
          ...(tokens.scope ? {
            sourceMeta: sql`${clevrSyncConnectors.sourceMeta} || ${JSON.stringify({ scope: tokens.scope })}::jsonb`,
          } : {}),
        })
        .where(and(
          ownedGoogleConnector(userId, id),
          googleConnectorLeaseMatches("googleRefreshLease", lease.id),
        ))
        .returning();
      if (updated) return { connector: updated, accessToken: tokens.accessToken };
      connector = await requireGoogleSheetsConnector(userId, id);
    } catch (error) {
      if (error instanceof StoredClevrSyncTokenError) throw reconnectRequired();
      if (!(error instanceof GoogleSheetsProviderError) || error.code !== "reconnect_required") throw error;
      await invalidateGrant(connector, lease.id);
      const current = await requireGoogleSheetsConnector(userId, id);
      if (!current.accessTokenEncrypted) throw error;
      connector = current;
    } finally {
      await releaseGoogleConnectorLease(userId, id, "googleRefreshLease", lease.id);
    }
  }

  try {
    return { connector, accessToken: decryptClevrSyncToken(connector.accessTokenEncrypted!) };
  } catch (error) {
    if (error instanceof StoredClevrSyncTokenError) {
      if (!connector.refreshTokenEncrypted) throw reconnectRequired();
      return getAccess(connector, connector.accessTokenEncrypted!);
    }
    throw error;
  }
}

export async function withGoogleSheetsAccess<T>(
  connector: GoogleConnector,
  operation: (accessToken: string, connector: GoogleConnector) => Promise<T>,
) {
  let access = await getAccess(connector);
  try {
    return await operation(access.accessToken, access.connector);
  } catch (error) {
    if (!(error instanceof GoogleSheetsProviderError) || error.code !== "google_token_rejected") throw error;
  }

  access = await getAccess(
    await requireGoogleSheetsConnector(connector.userId, connector.id),
    access.connector.accessTokenEncrypted!,
  );
  try {
    return await operation(access.accessToken, access.connector);
  } catch (error) {
    if (!(error instanceof GoogleSheetsProviderError) || error.code !== "google_token_rejected") throw error;
    await invalidateGrant(access.connector);
    throw reconnectRequired();
  }
}

export async function getGoogleSheetsConnectionState(connector: GoogleConnector) {
  try {
    await getAccess(connector);
    return "connected";
  } catch (error) {
    return error instanceof GoogleSheetsProviderError && error.code === "reconnect_required"
      ? "reconnect_required"
      : "temporary_error";
  }
}
