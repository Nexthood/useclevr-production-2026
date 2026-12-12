import { getAppHealth } from "@/lib/health/app-health";
import { NextResponse } from "next/server";

export async function GET() {
  const response = NextResponse.json(await getAppHealth());
  const testRevision = process.env.USECLEVR_TEST_SOURCE_REVISION;
  if (/^[a-f0-9]{40}$/.test(testRevision || "")) {
    response.headers.set("x-useclevr-test-revision", testRevision!);
    response.headers.set("x-useclevr-contract-signing", "disabled");
  }
  const appOnlyRevision = process.env.USECLEVR_APP_ONLY_SOURCE_REVISION;
  if (appOnlyRevision && /^[a-f0-9]{40}$/.test(appOnlyRevision)) {
    response.headers.set("x-useclevr-app-only-source-revision", appOnlyRevision);
  }
  return response;
}

export async function HEAD() {
  const health = await getAppHealth();
  return new Response(null, {
    status: 200,
    headers: {
      "x-useclevr-app": health.app,
      "x-useclevr-database": health.database,
      "x-useclevr-helper": health.helper,
    },
  });
}

export async function POST() {
  const health = await getAppHealth();
  const ready = health.database === "healthy";

  return NextResponse.json(
    {
      ...health,
      ok: ready,
      status: ready ? "ready" : "not-ready",
    },
    { status: ready ? 200 : 503 },
  );
}
