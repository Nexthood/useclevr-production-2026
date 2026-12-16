import "server-only";

import { NextResponse } from "next/server";

import { clevrSyncAccessErrorPayload } from "./access";
import { GoogleSheetsProviderError } from "./connectors/google-sheets";

export function clevrSyncSessionExpired() {
  return NextResponse.json(
    { code: "session_expired", error: "Sign in to UseClevr to continue." },
    { status: 401 },
  );
}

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
