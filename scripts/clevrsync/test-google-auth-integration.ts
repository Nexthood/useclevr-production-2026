import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { and, eq, inArray, sql } from "drizzle-orm";
import { NextRequest } from "next/server";

async function main() {
  // Run against a disposable, schema-initialized local PostgreSQL database.
  const url = new URL(process.env.CLEVRSYNC_TEST_DATABASE_URL ?? "");
  assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(url.hostname));
  assert.equal(url.pathname, "/clevrsync_test");
  const sharedMockKey = process.env.CLEVRSYNC_TEST_VAULT_KEY ?? randomBytes(32).toString("base64");
  Object.assign(process.env, {
    DATABASE_URL: url.href,
    NEON_USE_SERVERLESS: "false",
    NEON_USE_WS_POOL: "false",
    NEXT_PUBLIC_APP_URL: "https://test.useclevr.com",
    AUTH_SECRET: randomBytes(32).toString("base64"),
    CLEVRSYNC_TOKEN_ENCRYPTION_KEY: sharedMockKey,
    GOOGLE_CLEVRSYNC_CLIENT_ID: "test-client",
    GOOGLE_CLEVRSYNC_CLIENT_SECRET: randomBytes(32).toString("hex"),
  });

  const session = globalThis as typeof globalThis & {
    clevrSyncTestSession: { user: { id: string; role: string } } | null;
  };
  const pro = { user: { id: "user_pro", role: "user" } };
  const admin = { user: { id: "user_superadmin", role: "superadmin" } };
  const spreadsheetId = "syntheticspreadsheetid0001";
  const sheetName = "Synthetic Sales 2026";
  const sheetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
  let tokenFailure: string | null = null;
  let rejectedAccessToken: string | null = null;
  let omitCallbackRefreshToken = false;
  let accountMismatch = false;
  let refreshCount = 0;
  let resourceRequests = 0;
  let worksheetRows = [["Region", "Revenue"], ["NL", 42], ["DE", 38]];
  const { getGoogleSheetsScopes } = await import("@/services/clevrsync/connectors/google-sheets");
  const scope = getGoogleSheetsScopes().join(" ");

  globalThis.fetch = async (input, init) => {
    const requestUrl = new URL(String(input));
    if (requestUrl.hostname === "oauth2.googleapis.com") {
      const form = init?.body as URLSearchParams;
      if (form.get("grant_type") === "authorization_code") {
        return Response.json({
          access_token: "mock-consent-access",
          ...(omitCallbackRefreshToken ? {} : { refresh_token: "mock-offline-grant" }),
          expires_in: 3600,
          scope,
        });
      }
      assert.equal(form.get("refresh_token"), "mock-offline-grant");
      refreshCount++;
      await delay(30);
      if (tokenFailure) {
        return Response.json({ error: tokenFailure }, { status: tokenFailure === "invalid_grant" ? 400 : 503 });
      }
      return Response.json({ access_token: `mock-refreshed-access-${refreshCount}`, expires_in: 3600 });
    }

    const token = new Headers(init?.headers).get("authorization")?.replace("Bearer ", "");
    if (requestUrl.hostname === "www.googleapis.com" && requestUrl.pathname.endsWith("/about")) {
      const id = accountMismatch && token === "mock-consent-access" ? "other-account" : "same-account";
      return Response.json({ user: { permissionId: id } });
    }
    if (requestUrl.hostname === "www.googleapis.com" || requestUrl.hostname === "sheets.googleapis.com") {
      resourceRequests++;
      assert.ok(token);
      if (token === rejectedAccessToken) return Response.json({}, { status: 401 });
      if (requestUrl.pathname.endsWith("/files")) {
        return Response.json({ files: [{ id: spreadsheetId, name: "Synthetic Retail" }] });
      }
      if (requestUrl.pathname.includes("/values/")) {
        assert.ok(decodeURIComponent(requestUrl.pathname).endsWith(`/'${sheetName}'`));
        return Response.json({ values: worksheetRows });
      }
      return Response.json({
        spreadsheetId,
        properties: { title: "Synthetic Retail" },
        sheets: [
          { properties: { sheetId: 0, index: 0, title: "Notes" } },
          { properties: { sheetId: 1, index: 1, title: sheetName } },
        ],
      });
    }
    throw new Error("Unexpected request in ClevrSync integration test.");
  };

  const { db } = await import("@/lib/db");
  const { clevrSyncConnectors, datasetRows, datasets, users } = await import("@/lib/db/schema");
  const { decryptClevrSyncToken } = await import("@/services/clevrsync/token-vault");
  const { getOwnedClevrSyncConnector, updateClevrSyncConnector } = await import("@/services/clevrsync/sync-engine");
  const { GET: connectors } = await import("@/app/api/clevrsync/connectors/route");
  const { GET: spreadsheets } = await import("@/app/api/clevrsync/google/spreadsheets/route");
  const { GET: worksheets } = await import("@/app/api/clevrsync/google/worksheets/route");
  const { GET: oauthStart } = await import("@/app/api/clevrsync/google/oauth/start/route");
  const { GET: oauthCallback } = await import("@/app/api/clevrsync/google/oauth/callback/route");
  const { POST: preview } = await import("@/app/api/clevrsync/preview/route");
  const { POST: sync } = await import("@/app/api/clevrsync/sync/route");

  function request(path: string, params = new URLSearchParams(), body?: object) {
    return new NextRequest(`https://test.useclevr.com/api/clevrsync/${path}?${params}`, body ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    } : undefined);
  }

  async function consent(connectorId?: string) {
    const params = new URLSearchParams(connectorId ? { connectorId } : {});
    const start = await oauthStart(request("google/oauth/start", params));
    const destination = new URL(start.headers.get("location")!);
    assert.equal(destination.hostname, "accounts.google.com");
    assert.equal(destination.searchParams.get("redirect_uri"), "https://test.useclevr.com/api/clevrsync/google/oauth/callback");
    const callback = await oauthCallback(request("google/oauth/callback", new URLSearchParams({
      state: destination.searchParams.get("state")!,
      code: "synthetic-authorization-code",
    })));
    return new URL(callback.headers.get("location")!);
  }

  async function expectCode(response: Response, status: number, code: string) {
    assert.equal(response.status, status);
    assert.equal((await response.json()).code, code);
  }

  try {
    session.clevrSyncTestSession = pro;
    const restartedConnectorId = process.argv[2];
    if (restartedConnectorId) {
      const response = await spreadsheets(request("google/spreadsheets", new URLSearchParams({ connectorId: restartedConnectorId })));
      assert.equal(response.status, 200);
      assert.equal(refreshCount, 0, "fresh process must reuse the persisted encrypted token");
    } else {
      await db.insert(users).values([
        { id: pro.user.id, email: "pro-clevrsync@example.test" },
        { id: admin.user.id, email: "admin-clevrsync@example.test" },
      ]);

      const redirect = await consent();
      assert.equal(redirect.searchParams.get("google"), "connected");
      const connectorId = redirect.searchParams.get("connectorId")!;
      const params = new URLSearchParams({ connectorId, url: sheetUrl });
      const selection = { connectorId, spreadsheetId: sheetUrl, worksheetName: sheetName };
      const getConnector = () => getOwnedClevrSyncConnector(pro.user.id, connectorId);
      const list = () => spreadsheets(request("google/spreadsheets", params));
      const listWorksheets = () => worksheets(request("google/worksheets", params));
      const previewSheet = () => preview(request("preview", undefined, selection));
      const syncSheet = () => sync(request("sync", undefined, selection));

      const listed = await list();
      assert.equal(listed.status, 200);
      assert.equal((await listed.json()).spreadsheets[0].id, spreadsheetId);
      assert.equal((await (await listWorksheets()).json()).worksheets[1].title, sheetName);
      assert.equal((await (await previewSheet()).json()).preview.activeWorksheet, sheetName);
      assert.equal(refreshCount, 0);

      const beforeRefresh = (await getConnector())!;
      assert.notEqual(beforeRefresh.accessTokenEncrypted, "mock-consent-access");
      await updateClevrSyncConnector({ userId: pro.user.id, connectorId, tokenExpiresAt: new Date(0) });
      const refreshed = await Promise.all([list(), listWorksheets(), previewSheet()]);
      assert.deepEqual(refreshed.map(({ status }) => status), [200, 200, 200]);
      assert.equal(refreshCount, 1, "concurrent requests must share one refresh");
      const afterRefresh = (await getConnector())!;
      assert.equal(decryptClevrSyncToken(afterRefresh.accessTokenEncrypted!), "mock-refreshed-access-1");
      assert.equal(afterRefresh.refreshTokenEncrypted, beforeRefresh.refreshTokenEncrypted);

      execFileSync(process.execPath, [
        "-r", "tsx/esm", "--import", "./scripts/clevrsync/mocks/register-auth-integration.mjs",
        "scripts/clevrsync/test-google-auth-integration.ts", connectorId,
      ], { env: { ...process.env, CLEVRSYNC_TEST_VAULT_KEY: sharedMockKey }, stdio: "inherit" });

      rejectedAccessToken = "mock-refreshed-access-1";
      const beforeRetry = resourceRequests;
      assert.equal((await list()).status, 200);
      assert.equal(resourceRequests - beforeRetry, 2);
      assert.equal(refreshCount, 2);

      const syncResponses = await Promise.all([syncSheet(), syncSheet()]);
      assert.deepEqual(syncResponses.map(({ status }) => status).sort(), [200, 409]);
      const firstSync = await syncResponses.find(({ ok }) => ok)!.json();
      const datasetId = firstSync.datasetId;
      assert.ok(datasetId);
      assert.equal((await db.query.datasets.findMany({ where: eq(datasets.userId, pro.user.id) })).length, 1);
      assert.equal((await db.query.datasetRows.findMany({ where: eq(datasetRows.datasetId, datasetId) })).length, 2);
      const linked = (await getConnector())!.sourceMeta;
      assert.equal(linked.worksheetName, sheetName);
      assert.ok(linked.lastSuccessfulSync);

      // Simulate older Preview metadata that still names a sheet but dropped the dataset link and scope.
      await db.update(clevrSyncConnectors)
        .set({ sourceMeta: sql`${clevrSyncConnectors.sourceMeta} - 'datasetId' - 'scope' - 'lastSuccessfulSync'` })
        .where(eq(clevrSyncConnectors.id, connectorId));
      assert.equal((await previewSheet()).status, 200);
      const secondSync = await syncSheet();
      assert.equal(secondSync.status, 200);
      assert.equal((await secondSync.json()).datasetId, datasetId);
      assert.equal((await db.query.datasets.findMany({ where: eq(datasets.userId, pro.user.id) })).length, 1);

      // A row-write failure rolls back the replacement and leaves the last successful sync in place.
      const beforeFailure = (await getConnector())!.sourceMeta.lastSuccessfulSync;
      await db.execute(sql`alter table "DatasetRow" add constraint clevrsync_test_row check ("data"->>'Revenue' <> '999')`);
      worksheetRows = [["Region", "Revenue"], ["NL", 999]];
      try {
        await expectCode(await syncSheet(), 422, "sync_failed");
        const data = await db.query.datasets.findFirst({ where: eq(datasets.id, datasetId) });
        assert.equal(data?.rowCount, 2);
        assert.equal((await db.query.datasetRows.findMany({ where: eq(datasetRows.datasetId, datasetId) })).length, 2);
        assert.equal((await getConnector())!.sourceMeta.lastSuccessfulSync, beforeFailure);
      } finally {
        await db.execute(sql`alter table "DatasetRow" drop constraint clevrsync_test_row`);
      }

      session.clevrSyncTestSession = admin;
      for (const operation of [list, listWorksheets, previewSheet, syncSheet]) {
        await expectCode(await operation(), 403, "connector_forbidden");
      }
      const adminRedirect = await consent();
      const adminConnectorId = adminRedirect.searchParams.get("connectorId")!;
      assert.notEqual(adminConnectorId, connectorId);
      const adminSync = await sync(request("sync", undefined, { ...selection, connectorId: adminConnectorId }));
      assert.equal(adminSync.status, 200);
      assert.notEqual((await adminSync.json()).datasetId, datasetId);

      session.clevrSyncTestSession = null;
      for (const operation of [list, listWorksheets, previewSheet, syncSheet]) {
        await expectCode(await operation(), 401, "session_expired");
      }

      session.clevrSyncTestSession = pro;
      await updateClevrSyncConnector({ userId: pro.user.id, connectorId, tokenExpiresAt: new Date(0) });
      tokenFailure = "temporarily_unavailable";
      await expectCode(await list(), 503, "google_temporary_error");
      assert.ok((await getConnector())!.refreshTokenEncrypted);
      tokenFailure = "invalid_grant";
      for (const operation of [list, listWorksheets, previewSheet, syncSheet]) {
        await expectCode(await operation(), 401, "reconnect_required");
      }
      assert.equal((await getConnector())!.refreshTokenEncrypted, null);
      assert.equal((await getConnector())!.sourceMeta.datasetId, datasetId);
      assert.equal((await (await connectors(request("connectors"))).json()).connectionState, "reconnect_required");

      tokenFailure = null;
      assert.equal((await consent(connectorId)).searchParams.get("connectorId"), connectorId);
      const reconnected = (await getConnector())!;
      assert.equal(reconnected.organizationId, pro.user.id);
      assert.equal(reconnected.sourceMeta.datasetId, datasetId);
      assert.equal(reconnected.sourceMeta.worksheetName, sheetName);
      assert.equal(reconnected.sourceMeta.lastSuccessfulSync, beforeFailure);

      omitCallbackRefreshToken = true;
      accountMismatch = true;
      await updateClevrSyncConnector({ userId: pro.user.id, connectorId, tokenExpiresAt: new Date(0) });
      assert.equal((await consent(connectorId)).searchParams.get("google"), "error");
      accountMismatch = false;
      assert.equal((await consent(connectorId)).searchParams.get("connectorId"), connectorId);
      assert.equal((await getConnector())!.refreshTokenEncrypted, reconnected.refreshTokenEncrypted);
      const connection = await (await connectors(request("connectors", params))).json();
      assert.equal(connection.connectionState, "connected");
      assert.ok(connection.connectors.every((item: object) => !("accessTokenEncrypted" in item) && !("refreshTokenEncrypted" in item)));
      assert.equal((await db.query.datasets.findMany({
        where: and(eq(datasets.id, datasetId), eq(datasets.userId, pro.user.id)),
      })).length, 1);
      await updateClevrSyncConnector({
        userId: pro.user.id, connectorId, sourceMeta: { scope: getGoogleSheetsScopes()[0] },
      });
      await expectCode(await list(), 403, "google_discovery_scope_required");
      assert.equal((await listWorksheets()).status, 200);
      assert.equal((await previewSheet()).status, 200);
      console.log("ClevrSync OAuth, route, restart, isolation, and sync integration passed.");
    }
  } finally {
    if (!process.argv[2]) await db.delete(users).where(inArray(users.id, [pro.user.id, admin.user.id]));
    if ("end" in db.$client) await db.$client.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
