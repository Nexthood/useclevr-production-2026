import { type NextRequest, NextResponse } from "next/server";

import { AVOUCH_REFERRAL_COOKIE, isAvouchClickId } from "@/lib/referrals/avouch";
import { resolveClevrSyncBrowserOrigin } from "@/services/clevrsync/oauth-redirect";
import { clevrSyncSessionExpired, clevrSyncSignIn } from "@/services/clevrsync/session-response";
import { SQUARE_CALLBACK_PATH } from "@/integrations/retail/providers/square/square-oauth";
import {
  applyRuntimeSecurityHeaders,
  buildContentSecurityPolicy,
  isHttpsRequest,
} from "@/lib/security/http-headers.mjs";

const MCP_SUBDOMAIN_PATTERN = /^mcp(?:-test)?\.useclevr\.com(:?\d+)?$/;
const MCP_TEST_SUBDOMAIN_PATTERN = /^mcp-test\.useclevr\.com(:?\d+)?$/;
const PRODUCTION_APP_HOST = "app.useclevr.com";

const apiPrefix = "/api";
const publicApiPrefixes = ["/api/auth"];
const publicApiPaths = [
  "/api/health",
  "/api/chatgpt/mcp",
  "/api/chatgpt/oauth/authorize",
  "/api/chatgpt/oauth/jwks",
  "/api/chatgpt/oauth/token",
  "/api/debug/resend-status",
  "/api/mcp",
  "/api/payload/mcp",
  "/api/webhooks/stripe",
  "/api/webhooks/partner-contracts/dropbox-sign",
  "/api/internal/partner-contracts/run",
  "/api/payload/cms-users/login",
  "/api/payload/cms-users/refresh-token",
  "/api/payload/cms-users/forgot-password",
  "/api/payload/cms-users/reset-password",
  "/api/payload/cms-users/unlock",
  "/api/referral/visit",
  "/api/partner-applications",
  "/api/partner-applications/invitation",
  "/api/partner-applications/credentials",
  "/api/partners/contracts",
  "/api/partners/contracts/sign",
  "/api/partners/contracts/native",
  "/api/usy/chat",
  "/api/usy/contact",
  SQUARE_CALLBACK_PATH,
];

function hasSessionCookie(request: NextRequest) {
  return (
    request.cookies.has("authjs.session-token") ||
    request.cookies.has("__Secure-authjs.session-token") ||
    request.cookies.has("next-auth.session-token") ||
    request.cookies.has("__Secure-next-auth.session-token") ||
    request.cookies.has("payload-token")
  );
}

function isDemoRoute(pathname: string) {
  return pathname === "/demo" || pathname.startsWith("/demo/");
}

function hostnameFromHostHeader(host: string) {
  const normalizedHost = host.trim().toLowerCase();
  if (!normalizedHost) return "";

  try {
    return new URL(`http://${normalizedHost}`).hostname;
  } catch {
    return normalizedHost.split(":")[0] || "";
  }
}

function applyResponseSecurityHeaders(
  request: NextRequest,
  response: NextResponse,
  cspHeader: string,
) {
  applyRuntimeSecurityHeaders(response.headers, {
    csp: cspHeader,
    isHttps: isHttpsRequest(request),
  });
  return response;
}

function redirectWithCsp(request: NextRequest, url: URL, cspHeader: string) {
  const response = NextResponse.redirect(url);
  return applyResponseSecurityHeaders(request, response, cspHeader);
}

export default function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const pathname = nextUrl.pathname;
  const host = request.headers.get("host") || "";
  const isMcpSubdomain = MCP_SUBDOMAIN_PATTERN.test(host);
  const isMcpTestSubdomain = MCP_TEST_SUBDOMAIN_PATTERN.test(host);
  const isProductionAppHost = hostnameFromHostHeader(host) === PRODUCTION_APP_HOST;
  // Generate CSP Nonce
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const cspHeader = buildContentSecurityPolicy({ nonce, pathname });

  if (
    isMcpSubdomain &&
    pathname !== "/api/mcp" &&
    pathname !== "/api/payload/mcp" &&
    pathname !== "/api/chatgpt/mcp" &&
    pathname !== "/api/chatgpt/oauth/authorize" &&
    pathname !== "/api/chatgpt/oauth/jwks" &&
    pathname !== "/api/chatgpt/oauth/token" &&
    pathname !== "/.well-known/oauth-authorization-server" &&
    pathname !== "/.well-known/oauth-protected-resource" &&
    pathname !== "/.well-known/openai-apps-challenge"
  ) {
    const response = new NextResponse("Not Found", { status: 404 });
    applyRuntimeSecurityHeaders(response.headers, {
      csp: cspHeader,
      isHttps: isHttpsRequest(request),
    });
    return response;
  }

  const isLoggedIn = hasSessionCookie(request);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-useclevr-pathname", pathname);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  // A fragment survives browser redirects to sign-in without sending the referral to auth routes.
  const avouchClick = nextUrl.searchParams.get(AVOUCH_REFERRAL_COOKIE);
  if (
    isProductionAppHost &&
    request.method === "GET" &&
    !pathname.startsWith("/api/") &&
    request.headers.get("sec-fetch-dest") === "document" &&
    isAvouchClickId(avouchClick)
  ) {
    const referralUrl = nextUrl.clone();
    referralUrl.searchParams.delete(AVOUCH_REFERRAL_COOKIE);
    referralUrl.hash = `${AVOUCH_REFERRAL_COOKIE}=${avouchClick}`;
    const response = redirectWithCsp(request, referralUrl, cspHeader);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  if (isProductionAppHost && pathname === "/") {
    const appEntryUrl = nextUrl.clone();
    appEntryUrl.pathname = isLoggedIn ? "/app" : "/login";
    appEntryUrl.search = "";
    return redirectWithCsp(request, appEntryUrl, cspHeader);
  }

  if (isMcpTestSubdomain && (pathname === "/api/mcp" || pathname === "/api/payload/mcp")) {
    requestHeaders.set("x-internal-trusted-proxy", "1");
    const mcpUrl = nextUrl.clone();
    mcpUrl.pathname = "/api/payload/mcp";
    const response = NextResponse.rewrite(mcpUrl, {
      request: {
        headers: requestHeaders,
      },
    });
    return applyResponseSecurityHeaders(request, response, cspHeader);
  }

  const isPublicApiPrefix = publicApiPrefixes.some((prefix) => pathname.startsWith(prefix));
  const isPublicApiPath =
    publicApiPaths.includes(pathname) ||
    /^\/api\/partners\/contracts\/[^/]+\/documents\/(source|signed)$/.test(pathname);

  if (isDemoRoute(pathname)) {
    if (!isLoggedIn) {
      const registerUrl = nextUrl.clone();
      registerUrl.pathname = "/register";
      registerUrl.search = "";
      return redirectWithCsp(request, registerUrl, cspHeader);
    }

    const demoWorkspaceUrl = nextUrl.clone();
    demoWorkspaceUrl.pathname = "/app/dashboard";
    demoWorkspaceUrl.search = "";
    return redirectWithCsp(request, demoWorkspaceUrl, cspHeader);
  }

  const isClevrSyncApi = pathname.startsWith("/api/clevrsync/");
  // Recognize chunked Auth.js sessions here and leave JWT validation to the route.
  const hasClevrSyncSessionChunk = isClevrSyncApi && request.cookies.getAll().some(({ name }) =>
    /^(?:__Secure-)?(?:authjs|next-auth)\.session-token\.0$/.test(name),
  );

  if (!isLoggedIn && !hasClevrSyncSessionChunk && pathname.startsWith(apiPrefix) && !isPublicApiPrefix && !isPublicApiPath) {
    const response = pathname === "/api/clevrsync/google/oauth/start"
      ? clevrSyncSignIn(resolveClevrSyncBrowserOrigin(nextUrl.origin))
      : isClevrSyncApi
        ? clevrSyncSessionExpired()
        : NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return applyResponseSecurityHeaders(request, response, cspHeader);
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  return applyResponseSecurityHeaders(request, response, cspHeader);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
