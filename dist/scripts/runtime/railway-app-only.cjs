const fs = require("node:fs");
const path = require("node:path");

const catalogSql = `
  SELECT n.nspname AS namespace, c.relname AS "table", a.attname AS name,
         pg_catalog.format_type(a.atttypid, a.atttypmod) AS type,
         a.attnotnull AS "notNull", (a.atthasdef OR a.attidentity <> '') AS "hasDefault",
         ARRAY(SELECT attr.attname::text
               FROM pg_catalog.pg_index i
               CROSS JOIN LATERAL pg_catalog.unnest(i.indkey) WITH ORDINALITY AS k(num, position)
               JOIN pg_catalog.pg_attribute attr ON attr.attrelid = c.oid AND attr.attnum = k.num
               WHERE i.indrelid = c.oid AND i.indisprimary AND i.indisvalid
                 AND k.position <= i.indnkeyatts
               ORDER BY k.position) AS "primaryKey"
  FROM pg_catalog.pg_class c
  JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
  JOIN pg_catalog.pg_attribute a ON a.attrelid = c.oid
  WHERE c.relkind IN ('r', 'p') AND a.attnum > 0 AND NOT a.attisdropped
    AND n.nspname = ANY($1::text[]) AND pg_catalog.pg_table_is_visible(c.oid)
`;

// These application integrity objects are owned by SQL migrations.
const publicApplicationSql = `
  WITH required_indexes (table_name, name, first_key, second_key, predicate) AS (
    VALUES ('PartnerProgramApplication', 'PartnerProgramApplication_email_open_key',
            'lower(email)', NULL, '(status <> ''rejected''::text)'),
           ('PartnerProgramApplicationEmail', 'PartnerProgramApplicationEmail_once_key',
            '"applicationId"', 'kind',
            '(kind = ANY (ARRAY[''admin_notice''::text, ''receipt''::text, ''rejected''::text]))')
  ), required_triggers (table_name, name) AS (
    VALUES ('PartnerProgramApplication', 'partner_program_application_integrity'),
           ('PartnerProgramApplicationAudit', 'partner_program_application_audit_immutable'),
           ('PartnerProgramApplicationAudit', 'partner_validate_application_audit_subject')
  )
  SELECT 'unique index ' || r.name AS missing FROM required_indexes r
  WHERE NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_index i
    WHERE i.indrelid = pg_catalog.to_regclass(pg_catalog.format('public.%I', r.table_name))
      AND i.indexrelid = pg_catalog.to_regclass(pg_catalog.format('public.%I', r.name))
      AND i.indisunique AND i.indisvalid AND i.indisready
      AND i.indnkeyatts = CASE WHEN r.second_key IS NULL THEN 1 ELSE 2 END
      AND pg_catalog.pg_get_indexdef(i.indexrelid, 1, false) = r.first_key
      AND (r.second_key IS NULL OR pg_catalog.pg_get_indexdef(i.indexrelid, 2, false) = r.second_key)
      AND pg_catalog.pg_get_expr(i.indpred, i.indrelid) = r.predicate
  )
  UNION ALL
  SELECT 'enabled trigger ' || r.name FROM required_triggers r
  WHERE NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_trigger t
    WHERE t.tgrelid = pg_catalog.to_regclass(pg_catalog.format('public.%I', r.table_name))
      AND t.tgname = r.name AND t.tgenabled IN ('O', 'A') AND NOT t.tgisinternal
  )
`;

const manifestPath = path.join(__dirname, "..", "..", "data-config", "railway-app-only.json");
function readAppOnlyManifest() {
  let serialized;
  try {
    serialized = fs.readFileSync(manifestPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
  const manifest = JSON.parse(serialized);
  const buildId = fs
    .readFileSync(path.join(__dirname, "..", "..", "next-build", "BUILD_ID"), "utf8")
    .trim();
  if (
    manifest?.version !== 1 ||
    !buildId ||
    manifest.buildId !== buildId ||
    !/^[a-f0-9]{40}$/.test(manifest.sourceTree) ||
    !/^[a-f0-9]{40}$/.test(manifest.sourceRevision) ||
    !Array.isArray(manifest.tables) ||
    !manifest.tables.length
  ) {
    throw new Error("Invalid app-only artifact manifest.");
  }
  return manifest;
}

function compatibleType(expected, actual) {
  const canonical = (type) =>
    type
      .replaceAll(" ", "")
      .replace("charactervarying", "varchar")
      .replace(/^timestamp(\(\d+\))?(?![a-z])$/, "timestamp$1withouttimezone");
  expected = canonical(expected);
  actual = canonical(actual);
  if (expected === actual || (expected === "varchar" && actual === "text")) return true;
  const varchar = /^varchar\((\d+)\)$/;
  const length = varchar.exec(expected);
  const actualLength = varchar.exec(actual);
  return Boolean(
    length &&
    (actual === "text" ||
      actual === "varchar" ||
      (actualLength && Number(actualLength[1]) >= Number(length[1]))),
  );
}

function findColumnIssues(tables, rows) {
  const catalog = new Map();
  for (const row of rows) {
    const key = JSON.stringify([row.namespace, row.table]);
    if (!catalog.has(key)) catalog.set(key, new Map());
    catalog.get(key).set(row.name, row);
  }
  const issues = [];
  for (const { namespace, name, columns, primaryKey } of tables) {
    const actualColumns = catalog.get(JSON.stringify([namespace, name]));
    const label = `${namespace}.${name}`;
    if (!actualColumns) {
      issues.push(`missing or hidden table ${label}`);
      continue;
    }
    const [first] = actualColumns.values();
    if (primaryKey.length && JSON.stringify(primaryKey) !== JSON.stringify(first.primaryKey))
      issues.push(`primary key mismatch for ${label}`);
    const knownColumns = new Set(columns.map((column) => column.name));
    for (const column of columns) {
      const actual = actualColumns.get(column.name);
      const field = `${label}.${column.name}`;
      if (!actual) issues.push(`missing column ${field}`);
      else if (
        !compatibleType(column.type, actual.type) ||
        column.notNull !== actual.notNull ||
        (column.hasDefault && !actual.hasDefault)
      )
        issues.push(`column contract mismatch for ${field}`);
    }
    for (const actual of actualColumns.values()) {
      if (!knownColumns.has(actual.name) && actual.notNull && !actual.hasDefault)
        issues.push(`required extra column ${label}.${actual.name}`);
    }
  }
  return issues;
}

async function verifyAppOnly(manifest) {
  // Match the runtime's precedence so a compatible migration target cannot mask an incompatible app database.
  const connectionString = (process.env.DATABASE_URL || process.env.DIRECT_URL || "").trim();
  if (!/^postgres(?:ql)?:\/\//i.test(connectionString)) {
    throw new Error("App-only mode requires the application PostgreSQL connection URL.");
  }
  const { Client } = require("pg");
  const client = new Client({
    connectionString,
    application_name: "useclevr_railway_app_only",
    connectionTimeoutMillis: 10000,
    query_timeout: 15000,
  });
  let issues;
  try {
    await client.connect();
    await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    try {
      const namespaces = [...new Set(manifest.tables.map(({ namespace }) => namespace))];
      const { rows } = await client.query(catalogSql, [namespaces]);
      const prerequisites = await client.query(publicApplicationSql);
      issues = [
        ...findColumnIssues(manifest.tables, rows),
        ...prerequisites.rows.map(({ missing }) => missing),
      ];
    } finally {
      await client.query("ROLLBACK");
    }
  } catch {
    // Connection errors can contain private endpoint or credential details.
    throw new Error("App-only read-only schema check could not complete.");
  } finally {
    await client.end().catch(() => undefined);
  }
  if (issues.length) {
    throw new Error(
      `App-only schema incompatible (${issues.length}): ${issues.slice(0, 20).join("; ")}`,
    );
  }
  console.log(`App-only read-only schema check passed for source ${manifest.sourceRevision}.`);
}

module.exports = { readAppOnlyManifest, verifyAppOnly };
