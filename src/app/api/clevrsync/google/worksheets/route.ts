import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { requireClevrSyncAccess } from "@/services/clevrsync/access";
import { getGoogleSpreadsheetWorksheets, parseGoogleSpreadsheetId } from "@/services/clevrsync";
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
    const spreadsheetId = parseGoogleSpreadsheetId(
      searchParams.get("spreadsheetId") || searchParams.get("url") || "",
    );
    const spreadsheet = await withGoogleSheetsAccess(connector, (accessToken) =>
      getGoogleSpreadsheetWorksheets({ accessToken, spreadsheetId }),
    );
    return NextResponse.json(spreadsheet);
  } catch (error) {
    return clevrSyncGoogleError(error);
  }
}
