import { NextResponse } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { requireClevrSyncAccess } from "@/services/clevrsync/access";
import { parseGoogleSpreadsheetId, previewGoogleSheet } from "@/services/clevrsync";
import { requireGoogleSheetsConnector, withGoogleSheetsAccess } from "@/services/clevrsync/google-auth-store";
import { clevrSyncGoogleError, clevrSyncSessionExpired } from "@/services/clevrsync/google-errors";

export const dynamic = "force-dynamic";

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

    const connector = await requireGoogleSheetsConnector(session.user.id, connectorId);
    const spreadsheetId = parseGoogleSpreadsheetId(String(body?.spreadsheetId || ""));
    const worksheetName = typeof body?.worksheetName === "string" ? body.worksheetName : null;
    const preview = await withGoogleSheetsAccess(connector, (accessToken) =>
      previewGoogleSheet({ accessToken, spreadsheetId, worksheetName }),
    );

    return NextResponse.json({
      preview,
      dataset: {
        name: preview.fileName.replace(/\.csv$/i, ""),
        fileName: preview.fileName,
        columns: preview.columns.map((column) => column.name),
        rowCount: preview.rowCount,
        columnTypes: Object.fromEntries(preview.columns.map((column) => [column.name, column.type])),
        datasetType: "standard",
        source: "clevrsync",
      },
    });
  } catch (error) {
    return clevrSyncGoogleError(error);
  }
}
