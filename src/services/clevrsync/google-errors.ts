import "server-only";

import { NextResponse } from "next/server";

import { clevrSyncAccessErrorPayload } from "./access";
import { GoogleSheetsProviderError } from "./connectors/google-sheets";

export { clevrSyncSessionExpired } from "./session-response";

export function clevrSyncGoogleError(error: unknown) {
  const accessError = clevrSyncAccessErrorPayload(error);
  if (accessError) return NextResponse.json(accessError, { status: accessError.status });
  if (error instanceof GoogleSheetsProviderError) {
    return NextResponse.json({ code: error.code, error: error.message }, { status: error.status });
  }
  // Driver messages can contain SQL parameters. Log a fixed message only.
  console.error("[ClevrSync] Google Sheets operation failed");
  return NextResponse.json(
    { code: "google_temporary_error", error: "Google Sheets is temporarily unavailable." },
    { status: 503 },
  );
}
