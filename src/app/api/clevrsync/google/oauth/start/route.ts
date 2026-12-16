import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import { buildGoogleSheetsAuthorizationUrl } from "@/services/clevrsync";
import { ClevrSyncAccessError, requireClevrSyncAccess } from "@/services/clevrsync/access";
import { requireGoogleSheetsConnector } from "@/services/clevrsync/google-auth-store";
import { createGoogleOAuthState } from "@/services/clevrsync/google-oauth-state";
import {
  resolveClevrSyncBrowserOrigin,
  resolveClevrSyncGoogleRedirectUri,
} from "@/services/clevrsync/oauth-redirect";
import { clevrSyncSignIn } from "@/services/clevrsync/session-response";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const browserOrigin = resolveClevrSyncBrowserOrigin(request.nextUrl.origin);
  const session = await auth();
  if (!session?.user?.id) {
    return clevrSyncSignIn(browserOrigin);
  }

  try {
    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);
    const connectorId = request.nextUrl.searchParams.get("connectorId");
    if (connectorId) await requireGoogleSheetsConnector(session.user.id, connectorId);
    const state = createGoogleOAuthState({
      connectorId,
      userId: session.user.id,
      returnTo: request.nextUrl.searchParams.get("returnTo"),
    });
    const redirectUri = resolveClevrSyncGoogleRedirectUri(request.nextUrl.origin);
    return NextResponse.redirect(buildGoogleSheetsAuthorizationUrl({ state, redirectUri }));
  } catch (error) {
    const path = error instanceof ClevrSyncAccessError
      ? "/app/settings/checkout?plan=pro_monthly&discount=auto"
      : "/app/settings/data-connections?google=error";
    return NextResponse.redirect(new URL(path, browserOrigin));
  }
}
