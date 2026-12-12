import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const testService = "22dcb858-f0c0-426a-bc85-69766813372e";
const manifest = {
  version: 1,
  buildId: "test-build",
  sourceRevision: "a".repeat(40),
  sourceTree: "b".repeat(40),
  tables: [
    {
      namespace: "public",
      name: "Fixture",
      primaryKey: ["id"],
      columns: [{ name: "id", type: "varchar(80)", notNull: true, hasDefault: false }],
    },
  ],
};
const dbProbe = `
  const assert = require("node:assert/strict");
  const Module = require("node:module");
  const original = Module._load;
  const seen = [];
  Module._load = function (id, ...args) {
    if (id !== "pg") return original.call(this, id, ...args);
    return { Client: class {
      constructor({ connectionString }) {
        assert.equal(connectionString, process.env.DATABASE_URL);
        assert.equal(seen.length, 0);
      }
      async connect() {}
      async query(sql) {
        seen.push(sql.trim().split(/\\s+/)[0]);
        if (seen.length === 1) {
          assert.equal(sql, "BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
          return;
        }
        if (seen.length === 2) {
          assert.match(sql, /pg_catalog\\.pg_attribute/);
          return { rows: [{
            namespace: "public", table: "Fixture", name: "id", primaryKey: ["id"],
            type: process.env.DRIFT ? "integer" : "character varying(120)",
            notNull: true, hasDefault: false,
          }] };
        }
        if (seen.length === 3) {
          assert.match(sql, /pg_catalog\\.pg_trigger/);
          return { rows: [] };
        }
        assert.equal(sql, "ROLLBACK");
      }
      async end() {
        try {
          assert.deepEqual(seen, ["BEGIN", "SELECT", "WITH", "ROLLBACK"]);
        } catch (error) {
          console.error(error.message);
          process.exitCode = 1;
          return;
        }
        console.log("Only the read-only transaction ran");
      }
    }};
  };
  require(process.argv[1]);
`;

function run({ drift = false, test = false, target = true, buildId = manifest.buildId } = {}) {
  const bundle = mkdtempSync(path.join(os.tmpdir(), "railway-app-only-"));
  const runtime = path.join(bundle, "scripts", "runtime");
  try {
    mkdirSync(runtime, { recursive: true });
    mkdirSync(path.join(bundle, "data-config"));
    mkdirSync(path.join(bundle, "next-build"));
    writeFileSync(path.join(bundle, "next-build", "BUILD_ID"), buildId);
    for (const script of [
      "railway-predeploy.cjs",
      "railway-app-only.cjs",
      "partner-contract-test-policy.cjs",
      "load-env.cjs",
    ]) {
      copyFileSync(new URL(`../../runtime/${script}`, import.meta.url), path.join(runtime, script));
    }
    writeFileSync(
      path.join(bundle, "data-config", "railway-app-only.json"),
      JSON.stringify(manifest),
    );
    if (test) {
      writeFileSync(
        path.join(bundle, "data-config", "partner-contract-test-deploy.json"),
        JSON.stringify({
          serviceId: testService,
          sourceRevision: manifest.sourceRevision,
        }),
      );
    }
    return spawnSync(
      process.execPath,
      ["-e", dbProbe, path.join(runtime, "railway-predeploy.cjs")],
      {
        cwd: bundle,
        env: {
          PATH: process.env.PATH,
          ...(target
            ? {
                DATABASE_URL: "postgresql://fixture@127.0.0.1:1/app_runtime",
                DIRECT_URL: "postgresql://fixture@127.0.0.1:1/migration_target",
              }
            : {}),
          ...(drift ? { DRIFT: "1" } : {}),
          ...(test ? { RAILWAY_SERVICE_ID: testService } : {}),
        },
        encoding: "utf8",
      },
    );
  } finally {
    rmSync(bundle, { recursive: true, force: true });
  }
}

test("app-only bundles prepare and check the runtime database in a read-only transaction", () => {
  for (const test of [false, true]) {
    const result = run({ test });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Only the read-only transaction ran/);
    assert.match(result.stdout, /App-only read-only schema check passed/);
  }
});

test("incompatible schema or missing database blocks Railway before startup", () => {
  const incompatible = run({ drift: true });
  assert.equal(incompatible.status, 1);
  assert.match(incompatible.stdout, /Only the read-only transaction ran/, incompatible.stderr);
  assert.match(incompatible.stderr, /column contract mismatch for public\.Fixture\.id/);
  const missing = run({ target: false });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /requires the application PostgreSQL connection/);
  assert.doesNotMatch(missing.stdout, /Only the read-only transaction ran/);
});

test("a manifest from another build fails closed", () => {
  const result = run({ buildId: "different-build" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Invalid app-only artifact manifest/);
  assert.doesNotMatch(result.stdout, /Only the read-only transaction ran/);
});
