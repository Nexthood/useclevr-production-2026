import { NextResponse } from "next/server";

export function clevrSyncSessionExpired() {
  return NextResponse.json(
    { code: "session_expired", error: "Sign in to UseClevr to continue." },
    { status: 401 },
  );
}

export function clevrSyncSignIn(browserOrigin: string) {
  const url = new URL("/login", browserOrigin);
  url.searchParams.set("callbackUrl", "/app/settings/data-connections");
  return NextResponse.redirect(url);
}
