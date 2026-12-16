import { NextResponse, type NextRequest } from "next/server";

import { auth } from "@/lib/auth/auth";
import { requireBuiltinUserRecord } from "@/lib/auth/builtin-user-store";
import {
  exchangeGoogleSheetsCode,
  getGoogleSheetsScope,
  getGoogleSheetsScopes,
} from "@/services/clevrsync";
import { requireClevrSyncAccess } from "@/services/clevrsync/access";
import { verifyGoogleOAuthState } from "@/services/clevrsync/google-oauth-state";
import {
  resolveClevrSyncBrowserOrigin,
  resolveClevrSyncGoogleRedirectUri,
} from "@/services/clevrsync/oauth-redirect";
import { saveGoogleSheetsAuthorization } from "@/services/clevrsync/google-auth-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const browserOrigin = resolveClevrSyncBrowserOrigin(request.nextUrl.origin);
  const fallbackUrl = new URL("/app/settings/data-connections?google=error", browserOrigin);
  const session = await auth();
  if (!session?.user?.id) return NextResponse.redirect(fallbackUrl);

  try {
    await requireBuiltinUserRecord(session.user.id);
    await requireClevrSyncAccess(session.user);
    const code = request.nextUrl.searchParams.get("code");
    const stateValue = request.nextUrl.searchParams.get("state");
    const error = request.nextUrl.searchParams.get("error");
    if (error) throw new Error("Google authorization was cancelled.");
    if (!code || !stateValue) throw new Error("Google authorization response is incomplete.");

    const state = verifyGoogleOAuthState(stateValue, session.user.id);
    const tokens = await exchangeGoogleSheetsCode({
      code,
      redirectUri: resolveClevrSyncGoogleRedirectUri(request.nextUrl.origin),
    });

    const scope = tokens.scope ?? getGoogleSheetsScopes().join(" ");
    if (!scope.split(/\s+/).includes(getGoogleSheetsScope())) {
      return NextResponse.redirect(fallbackUrl);
    }
    const connector = await saveGoogleSheetsAuthorization(session.user.id, state.connectorId, {
      ...tokens, scope,
    });

    const redirectUrl = new URL(state.returnTo, browserOrigin);
    redirectUrl.searchParams.set("google", "connected");
    redirectUrl.searchParams.set("connectorId", connector.id);
    return NextResponse.redirect(redirectUrl);
  } catch {
    return NextResponse.redirect(fallbackUrl);
  }
}
