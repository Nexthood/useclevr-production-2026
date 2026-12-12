import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { is } from "drizzle-orm";
import { getTableConfig, PgTable } from "drizzle-orm/pg-core";
import * as schema from "../../src/lib/db/schema.ts";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const sourceRevision = git("rev-parse", "HEAD");
const sourceTree = git("rev-parse", "HEAD^{tree}");
const [mode] = process.argv.slice(2);
const buildId = readFileSync("dist/.next/BUILD_ID", "utf8").trim();
if (!buildId) throw new Error("Packaged build ID is empty.");
const manifestPath = "dist/data-config/railway-app-only.json";

if (mode === "--verify-promotion") {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const test = JSON.parse(
    readFileSync("dist/data-config/partner-contract-test-deploy.json", "utf8"),
  );
  if (
    manifest.version !== 1 ||
    manifest.buildId !== buildId ||
    manifest.sourceTree !== sourceTree ||
    !/^[a-f0-9]{40}$/.test(manifest.sourceRevision) ||
    manifest.sourceRevision !== test.sourceRevision ||
    test.serviceId !== "22dcb858-f0c0-426a-bc85-69766813372e" ||
    !manifest.tables?.length
  ) {
    throw new Error(
      "App-only promotion requires the TEST bundle built from the current source tree.",
    );
  }
  console.log(
    `Verified TEST source ${manifest.sourceRevision} matches production tree ${sourceTree}.`,
  );
} else if (mode === undefined) {
  const tables = Object.values(schema)
    .filter((value) => is(value, PgTable))
    .map(getTableConfig)
    .map(({ schema: namespace = "public", name, columns, primaryKeys }) => {
      const primaryKey = (
        primaryKeys[0]?.columns ?? columns.filter((column) => column.primary)
      ).map((column) => column.name);
      return {
        namespace,
        name,
        columns: columns.map((column) => ({
          name: column.name,
          type: column.getSQLType(),
          notNull: column.notNull || primaryKey.includes(column.name),
          hasDefault: column.default !== undefined || Boolean(column.generatedIdentity),
        })),
        primaryKey,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!tables.length) throw new Error("App-only schema contract is empty.");
  // These tables are managed by raw SQL in the standard predeploy.
  tables.push({
    namespace: "public",
    name: "PartnerProgramApplicationRateLimit",
    primaryKey: ["fingerprint", "windowStart"],
    columns: [
      { name: "fingerprint", type: "text", notNull: true, hasDefault: false },
      { name: "windowStart", type: "timestamp with time zone", notNull: true, hasDefault: false },
      { name: "count", type: "integer", notNull: true, hasDefault: false },
    ],
  });
  const supportIssueColumns = [
    ["id", "varchar", true],
    ["user_id", "varchar", true],
    ["user_email", "varchar", true],
    ["subject", "varchar", true],
    ["message", "varchar", true],
    ["category", "varchar", true, true],
    ["priority", "enum_support_issues_priority", true, true],
    ["status", "enum_support_issues_status", true, true],
    ["admin_note", "varchar"],
    ["admin_name", "varchar"],
    ["admin_note_updated_at", "timestamp(3) with time zone"],
    ["resolved_at", "timestamp(3) with time zone"],
    ["updated_at", "timestamp(3) with time zone", true, true],
    ["created_at", "timestamp(3) with time zone", true, true],
  ];
  tables.push({
    namespace: "public",
    name: "support_issues",
    primaryKey: ["id"],
    columns: supportIssueColumns.map(([name, type, notNull = false, hasDefault = false]) => ({
      name,
      type,
      notNull,
      hasDefault,
    })),
  });
  mkdirSync("dist/data-config", { recursive: true });
  writeFileSync(
    manifestPath,
    JSON.stringify({ version: 1, buildId, sourceRevision, sourceTree, tables }) + "\n",
    { flag: "wx" },
  );
  console.log(`Prepared app-only bundle ${sourceRevision} with ${tables.length} tables.`);
} else {
  throw new Error("Unknown app-only artifact command.");
}
