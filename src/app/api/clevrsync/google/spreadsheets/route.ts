import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { requireClevrSyncAccess } from "@/services/clevrsync/access";
import {
  GoogleSheetsProviderError,
  listGoogleSpreadsheets,
  requiresSpreadsheetListingScope,
} from "@/services/clevrsync/connectors/google-sheets";
import { requireGoogleSheetsConnector, withGoogleSheetsAccess } from "@/services/clevrsync/google-auth-store";
import { clevrSyncGoogleError, clevrSyncSessionExpired } from "@/services/clevrsync/google-errors";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) return clevrSyncSessionExpired();

    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);

    const searchParams = request.nextUrl.searchParams;
    const connector = await requireGoogleSheetsConnector(session.user.id, searchParams.get("connectorId"));
    const requestedPageSize = Number(searchParams.get("pageSize") || "");
    const result = await withGoogleSheetsAccess(connector, (accessToken, current) => {
      const scope = current.sourceMeta.scope;
      if (typeof scope === "string" && requiresSpreadsheetListingScope(scope)) {
        throw new GoogleSheetsProviderError(
          "google_discovery_scope_required", "Reconnect Google Sheets to browse spreadsheets.", 403,
        );
      }
      return listGoogleSpreadsheets({
        accessToken,
        search: searchParams.get("search"),
        pageSize: Number.isFinite(requestedPageSize) ? requestedPageSize : undefined,
        pageToken: searchParams.get("pageToken"),
      }).catch((error: unknown) => {
        if (error instanceof GoogleSheetsProviderError && error.code === "google_scope_required") {
          throw new GoogleSheetsProviderError(
            "google_discovery_scope_required", "Reconnect Google Sheets to browse spreadsheets.", 403,
          );
        }
        throw error;
      });
    });

    return NextResponse.json({ connectorId: connector.id, ...result });
  } catch (error) {
    return clevrSyncGoogleError(error);
  }
}
