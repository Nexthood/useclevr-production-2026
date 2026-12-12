# Railway Deployment

## Table Of Contents

- [App-only Railway release](#app-only-railway-release)
- [Railway Settings](#railway-settings)
- [Build Shape](#build-shape)
- [Runtime Commands](#runtime-commands)
- [Railway CLI](#railway-cli)
- [Local Checks](#local-checks)
- [Troubleshooting](#troubleshooting)

Railway deploys generated production output from the `dist` branch.

Railway test deploy review uses the `beta` source branch and `dist-test` deployment branch. Keep
test deploy checks away from `main`, `dist`, and the live app unless a task explicitly changes scope.

Production and test deploy flows stay isolated:

| Source branch | Generated branch | Railway service                  | Domain              |
| ------------- | ---------------- | -------------------------------- | ------------------- |
| `main`        | `dist`           | Production service, root `/dist` | `app.useclevr.com`  |
| `beta`        | `dist-test`      | Test service, root `/dist`       | `test.useclevr.com` |

Generated deployment branches are output branches. Do not merge `dist` or `dist-test` back into
source branches.

## Test-only GitHub Actions deployment

Use TEST → COMMIT → PUSH → GITHUB ACTIONS → RAILWAY → VERIFY for the existing test service. Local Railway CLI authentication is optional and must not block the GitHub-connected deployment path. A push to `beta` runs source/integration validation and `beta-maintenance.yml`; that workflow builds, smoke-tests and publishes `dist-test` with the automatically issued `GITHUB_TOKEN` and `contents: write`. No custom Railway deployment secret is required. Empty repository/environment secret lists do not mean the automatic Actions token is missing.

The beta publisher defaults to test-only publication. Its beta-to-main promotion job requires an explicit manual dispatch with `promote_to_production=true`; a normal beta push does not create/merge a release PR or dispatch production. Check for an existing beta-to-main PR before a test push because its separate PR automation can promote a ready release PR.

The beta publisher adds a non-secret contract validation marker with the source revision and TEST service UUID. Predeploy and startup require that exact service and a valid source revision. Railway environment IDs and database-isolation evidence are not deployment gates. Older markers may include environment metadata; the runtime ignores that metadata.

| Field | Reference |
| --- | --- |
| TEST service | `22dcb858-f0c0-426a-bc85-69766813372e` |

The existing GitHub Actions → Railway mapping remains `dist-test` → `useclevr TEST` and `dist` → `useclevr app`. TEST artifacts force contract management, binding sends and the contract worker off, with signing mode `draft`. The ordinary TEST publisher skips hosted migrations before creating a database client, and disposable CI checks validate migrations. An app-only TEST artifact runs the same read-only compatibility gate as the promoted production artifact.

The health response includes `x-useclevr-test-revision` and `x-useclevr-contract-signing: disabled`. Health confirms availability, not database separation. The historical sandbox diagnostic records unavailable identity/configuration evidence for that diagnostic; it is not an active deployment check. Actual provider signing still requires separate approved configuration and recipient authorization. Do not expose secret values or infer configured QA recipients from CI fixtures.

## App-only Railway release

The Railway predeploy prepares the standalone runtime and checks the app-only artifact manifest.
The app-only gate opens a PostgreSQL `REPEATABLE READ READ ONLY` transaction against the
application's `DATABASE_URL` (or its `DIRECT_URL` fallback), reads the PostgreSQL catalogs and rolls
back. The gate checks visible tables, column types, nullability, required defaults, primary keys and
the application integrity objects declared in the manifest and gate. The contract covers the Drizzle
schema, the SQL-owned application rate-limit and support issue tables, and required application
indexes and triggers. The DB role needs catalog read access and visibility of the app schema. An
unavailable database, mismatched build manifest or incompatible schema fails predeploy before
Railway starts the candidate. A database owner reviews release prerequisites for features outside
this structural contract. App-only startup skips Payload initialization seeding. Ordinary releases
use the migration transaction.

For PR #454, the release owner follows this sequence.

1. Approve the separate app-only implementation PR and merge it into `beta`. Keep #454 in draft.
   Verify that #454 includes only the approved form fix and its app-only release prerequisite. Wait
   for required checks and scheduled beta publications to settle.
2. Run **Publish Dist-Test from Beta** on `beta` with `confirm=yes`, `app_only=true` and
   `promote_to_production=false`. Record the full `dist-test` commit and source tree. Verify the
   successful read-only predeploy and the app-only source revision from `/api/health` on Railway
   TEST. Verify both anonymous forms and their default categories. Submit test applications only
   after the operator verifies isolated TEST database and mail delivery. Confirm receipt and storage
   for both test applications before approving production.
3. Record production authorization for that exact TEST deployment and confirm that the candidate
   tree is compatible with the intended production schema. Set the GitHub repository Actions
   variable `RAILWAY_APP_ONLY_DIST_TEST_COMMIT` to the full verified `dist-test` commit. Keep
   `beta` and `dist-test` fixed during promotion. Mark #454 ready only after the pin is in place.
   The production workflow checks the pinned artifact and source tree, strips the TEST service
   policy marker and publishes the same app artifact. The existing Railway predeploy checks the
   production schema before startup. A failed gate leaves the current production deployment active.
4. Verify the new Railway deployment commit and the `x-useclevr-app-only-source-revision` response
   header. From the public landing page, click through both anonymous application routes and
   verify HTTP 200, editable fields and the expected category. Leave the production forms
   unsubmitted. Clear the Actions variable after the authorized release completes and all its
   production publication runs settle.

## Railway Settings

- Branch: `dist`
- Root directory: `/dist`
- Config file path: `/server-config/railway.json`
- Builder: Railpack

Leave Railway dashboard build, pre-deploy, and start command overrides empty unless debugging a
temporary incident. The config file owns those commands.

## Build Shape

```mermaid
flowchart TD
  Main[main branch] --> Build[pnpm prod:build]
  Beta[beta branch] --> TestBuild[pnpm prod:build]

  Build --> DistBranch[dist branch /dist]
  TestBuild --> DistTestBranch[dist-test branch /dist]

  Config[dist-root/server-config/railway.json] --> ServerConfig[server-config/railway.json]
  Railpack[dist-root/railpack.json] --> RailpackRoot[railpack.json at deployment root]

  DistBranch --> ProdRailway[Production Railway service]
  DistTestBranch --> TestRailway[Test Railway service]
  ServerConfig --> ProdRailway
  ServerConfig --> TestRailway
  RailpackRoot --> ProdRailway
  RailpackRoot --> TestRailway
```

GitHub Actions builds the app from `main`, publishes generated output to `/dist` on the `dist`
branch, and publishes Railway config to `/server-config/railway.json` on the same branch.

The test flow builds from `beta`, publishes generated output to `/dist` on the `dist-test` branch,
and lets the dedicated Railway test service deploy from that branch.

`dist-root/server-config/railway.json` controls deploy with a prebuilt `/dist`. The build command
outputs `"echo prebuilt"` since GitHub Actions publishes generated output directly to `/dist`.

`dist-root/railpack.json` declares the Node.js provider and skips dependency installation — the
standalone bundle includes all production modules in `dist/node_modules/`.

The generated output intentionally does not include `pnpm-workspace.yaml`, `railway.json`, or
`vercel.json`.

Generated output also excludes repository secrets, environment files, caches, source workspace
metadata, and dependency folders that are not part of the standalone runtime contract.

## Local Private Config

- `.railway/project.json` is a local machine link file and stays ignored.
- Keep a private restore-ready copy of `.railway/project.json` outside the repo so a fresh checkout
  can reconnect to the right Railway project without guesswork.
- Keep real tokens and environment files in private local storage only, never in source control.
- Set `PAYLOAD_MCP_TEST_API_KEY` only on the Railway test service. The matching Payload MCP API key
  must enable only `listDashboardDatasets` and `getDashboardDatasetInsights` at
  `https://mcp-test.useclevr.com/api/payload/mcp`.

## Runtime Commands

Railway config uses:

```bash
node ./scripts/runtime/railway-predeploy.cjs
node .next/standalone/server.js
```

The predeploy command runs an idempotent additive schema sync for generated deployments. It creates
the required application fields and Payload support-issue schema when an existing production
database lacks them, copies legacy support tickets into Payload without duplicate IDs, and supplies
timestamp defaults required by dashboard and dataset writes. Railway starts the prebuilt Next.js
standalone server after the schema sync completes.

Generated Railway output also stores a regular-file copy of the required Next.js runtime build
directory under `next-build-extra/`. The predeploy helper restores that copy when the published pnpm
store is incomplete, then applies database changes when `DATABASE_URL` or `DIRECT_URL` is present.

## Railway CLI

Fastest safe local operator flow:

```bash
pnpm railway:login
pnpm railway:link -- --project <project-id-or-name> --environment <environment-id-or-name> --service <service-id-or-name>
pnpm railway:status
pnpm railway inspect
pnpm railway:logs
pnpm railway:cleanup
pnpm railway:cleanup -- --keep-success
```

List recent deployments with statuses:

```bash
railway deployment list
```

Trigger the latest deploy:

```bash
railway redeploy
```

If `redeploy` is unavailable in the installed CLI:

```bash
railway up
```

The Railway CLI v4 native binary does not work well in non-TTY environments
(see [railwayapp/cli#683](https://github.com/railwayapp/cli/issues/683)).
This project uses a GraphQL wrapper (`scripts/server/railway/railway.cjs`)
that makes API calls directly. It replaces the native binary for auth,
project listing, linking, and status. Unsupported commands fall through
to the native binary.

```bash
pnpm railway:login           # Verify token & show user info
pnpm railway:list            # List projects (create one on Railway first)
pnpm railway:link            # Link current directory to a project
pnpm railway:status          # Show linked project status
pnpm railway inspect         # Show linked project environments, services, domains, and latest deployments
```

Token auth is required. Set `RAILWAY_API_TOKEN` in `.env` (loads
automatically — no need to source). Generate a token at
https://railway.app/account/tokens.

Shell-provided `RAILWAY_API_TOKEN` or `RAILWAY_TOKEN` takes priority over `.env`. Use a shell
token when you need to inspect a different Railway account or project without changing the private
local token file.

**Important:** Always use the project's Railway wrapper or native Railway CLI to query deploy
status. Do not hand-craft GraphQL queries against the Railway API — the schema changes frequently
and direct queries are brittle. The wrapper at `scripts/server/railway/railway.cjs` handles auth,
token loading, and error formatting.

`pnpm railway:cleanup` marks every deployment across every service and environment in the linked
project as `REMOVED`. `pnpm railway:cleanup -- --keep-success` removes only deployments whose
status is not `SUCCESS`. Confirm the linked project before either command. Railway keeps removed
entries in API history and provides no permanent-delete operation.

## Railpack Configuration

Railpack uses `railpack.json` at the deployment root (the `dist` branch root, not inside `/dist`).
The config declares only the Node.js provider — no custom install/build steps:

```json
{
  "provider": "node"
}
```

- `provider` must be a singular string (`"node"`), not a plural array (`["node"]`) — the plural form
  is silently ignored by Railpack.
- Custom `install`/`build` steps were removed because they prevent Railpack from setting up the
  Node.js runtime, causing `node: command not found` at deploy time.
- Railpack's default npm install is instant because `dist/package.json` has empty `dependencies: {}`.
  The real production modules are bundled in `dist/node_modules/` from `.next/standalone`.

## Node Modules in Dist Output

`dist/node_modules/` (33MB, pnpm symlink structure via `.pnpm/`) is committed to the `dist` branch.
Railpack needs `node_modules` present in the source for its build graph checksum calculation.
Without it, Railway fails with:

```
failed to calculate checksum of ref ...: "/app/node_modules": not found
```

Key requirements:

- `node_modules/` must NOT appear in any `.gitignore` that applies to the `dist` branch.
- The symlink structure must be relative, not absolute. Use `cp -a` (not `fs.cpSync`) when copying
  the standalone output — Node.js `fs.cpSync` resolves relative symlinks to absolute paths, which
  breaks the pnpm structure on Railway.

## Local Checks

```bash
pnpm validate:dist
pnpm prod:build
test ! -f dist/pnpm-workspace.yaml
test ! -f dist/pnpm-lock.yaml
test -f dist/package-lock.json  # minimal lockfile for Railpack npm detection
test ! -f dist/railway.json
test ! -f dist/vercel.json
test -f dist/node_modules/.pnpm  # node_modules must be present
test -f dist/railpack.json
```

## Troubleshooting

### Build Phase Failures

If Railway logs show `RUN npm i`, Railpack did not activate pnpm from the generated deployment
package or Railway is building the wrong root directory. Confirm Railway uses branch `dist`, root
directory `/dist`, and config file path `/server-config/railway.json`.

If logs show workspace metadata errors, confirm generated `/dist` does not contain
`pnpm-workspace.yaml` and the deployment branch root does not contain `pnpm-workspace.yaml`.

If logs show pnpm requiring a newer Node release, keep the deployment package on a pnpm version that
matches Railway's current Node runtime until Railway moves past the requirement.

If Railpack starts a dependency install for the test deploy, confirm the `dist-test` branch contains
only the minimal npm lockfile inside `/dist`. The standalone bundle includes production modules, and
the generated deployment package must not include pnpm workspace metadata.

If logs show `ERR_PNPM_NO_LOCKFILE`, keep Railway runtime installs on `--no-frozen-lockfile` because
the generated deployment package is smaller than the source workspace and Railway installs from
generated output only.

If logs show `failed to calculate checksum of ref ... "/app/node_modules": not found`:

- `node_modules/` is missing from the deployed branch.
- Check `.gitignore` on the deployment branch — `node_modules/` must not be ignored.
- Check the publish workflow — cleanup steps must not `rm -rf node_modules`.
- Regenerate dist output with `pnpm prod:build` and republish.

### Runtime Errors (502 / Healthcheck Failures)

For loading-screen serialization failures, connection-reset diagnosis and CMS email warnings,
use the [16 November runtime review](PRODUCTION_RUNTIME_2026_11_16.md).

If Railway deploys successfully but the app returns 502:

1. Check Railway logs for server startup errors or crash traces.
2. Verify `DATABASE_URL` and `AUTH_SECRET` are set in Railway environment variables.
   Google OAuth requires `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` or the common
   `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` aliases. LinkedIn OAuth requires
   `AUTH_LINKEDIN_ID` and `AUTH_LINKEDIN_SECRET` or the common `LINKEDIN_CLIENT_ID`
   and `LINKEDIN_CLIENT_SECRET` aliases.
   Email verification requires `RESEND_API_KEY` and `EMAIL_FROM` using a verified
   `useclevr.com` sender.
3. Confirm the generated start command is `sh start.sh`, with no dashboard start override.
4. Confirm the database is reachable with the provider-required TLS configuration:
   - Runtime pools and Payload pass the connection URL to `pg`; URL SSL parameters configure TLS.
   - For certificate-verified public endpoints, use `sslmode=verify-full` and the provider's trusted
     CA where needed. Verify the certificate hostname before an owner-authorized configuration change.
   - Never resolve an SSL warning by disabling certificate verification or enabling libpq
     compatibility semantics. URL SSL parameters can replace an explicitly supplied `ssl` object.
   - Review the predeploy client's existing `rejectUnauthorized: false` fallback separately: it
     requires a provider-specific CA/hostname assessment. Do not copy that fallback into runtime pools.
5. Check `/api/health` JSON for `database: "ready"` after startup:
   - Railway receives HTTP 200 from the liveness healthcheck while database readiness is reported in
     the response body.
   - Use `POST /api/health` for a strict readiness check that returns 503 while the database is not
     ready.

If the test app redirects to the wrong host, set both `AUTH_URL` and `NEXTAUTH_URL` on the Railway
test service to `https://test.useclevr.com`. The Railway runtime keeps these public auth URLs for
browser redirects and OAuth callbacks while binding the server internally to `0.0.0.0`.

Register OAuth provider callbacks exactly:

- Google test callback: `https://test.useclevr.com/api/auth/callback/google`
- LinkedIn test callback: `https://test.useclevr.com/api/auth/callback/linkedin`

Generated Railway startup sets `USECLEVR_SERVER_TARGET=railway`. Auth redirects accept the current
origin, local development origins, and HTTPS `useclevr.com` origins; internal listener addresses such
as `0.0.0.0:8080` are never the destination for a successful browser login.

Keep test-service environment variables separate from production. Stripe test mode belongs on the
test service, and live Stripe keys belong only on the production service.

If runtime logs show `Could not find a production build in the './.next' directory`, keep the
generated `next-build` folder and the runtime restore step. Railway can omit dot-directories from the
service snapshot, while Next still expects `.next` at runtime.

## Smoke Checks

After a test deployment:

- Check `/api/health`.
- Verify sign-in and protected dashboard access.
- Upload a small dataset.
- Confirm the datasets table renders.
- Ask one AI analysis question.
- Open Reports & Downloads.
- Review Railway logs for startup, database, auth, and healthcheck errors.
