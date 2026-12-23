# Done TODO

This retired queue stores completed work after product requirements and changelog updates are handled
where needed.

Get the T-number from `.TODO/config.json` before adding new tasks. Keep task numbers stable when
moving work between states.

- [TODO-next.md](todo-next.md)
- [TODO-done.md](todo-done.md)
- [TODO-ignore.md](todo-ignore.md)
- [TODO-future.md](todo-future.md)
- [.TODO/config.json](config.json)

## Label: stability

- T-1129. Restore personal links, statistics and referral attribution for pending and rejected applicants and verify with isolated accounts. (labels: stability, dashboard, testing; commit: worktree)

- T-1128. Resolve four high advisories in CSV parsing, shared utilities and editor tooling. (labels: stability, security, testing; commit: worktree)

- T-1111. Render dashboard loading screens on the server, contain idle database connection errors, verify protected and partner routes, and document production warning diagnosis for owner review. (labels: stability, security, testing; commit: ea30e53b)

## Label: deployment

- T-1123. Verify database compatibility with a read-only Railway predeploy and promote the exact approved TEST app build for the partner form hotfix. (labels: deployment, stability, testing; commit: 8a33ac48)

- T-1106. Require the verified Railway beta environment and TEST service while retaining signing and migration safeguards. (labels: deployment, security, testing; commit: worktree)

- T-1086. Serve the OpenAI domain challenge as exact public plain text without authentication or redirects on the app and MCP hosts. (labels: mcp, deployment, testing; commit: 7eda8504)

- T-1066. The dashboard World Map aggregates the same row scope as the KPI row: semantic-KPI datasets feed the map every stored row through one shared scope selector instead of the default 30-day window, fallback-KPI datasets keep the range-filtered scope on both sides, and a regression suite pins the 220-row/42-row fingerprint with map totals equal to KPI totals. (labels: dashboard, data, metrics; commit: worktree)
- T-1062. Usy contact handoff 502s expose their exact outbound cause: safe structured diagnostics classify DNS/connection/TLS/timeout/HTTP failures server-side without logging secrets or customer data. (labels: ai, deployment, observability; commit: worktree)
- T-1061. The Usy → n8n contact handoff keeps repository configuration on the published production webhook path: regression tests ban the n8n manual-test path from runtime source and env examples and pin HTTP 200 `{"ok":true}` as a successful handoff. (labels: ai, deployment, quality; commit: worktree)
- T-1025. Production application responses apply centralized security headers, a compatible Content Security Policy, HTTPS-only HSTS, and no global wildcard CORS. (labels: deployment, security, testing; commit: 1e8809b4)
- T-988. Railway predeploy applies the upload-credit backfill with a conflict target that matches the Credit Ledger idempotency-key unique index. (labels: deployment, billing, stability; commit: b9eb8f5)
- T-776. Wrap Payload CMS seed onInit with graceful table-existence check before querying cms-users collection, so static page generation succeeds on fresh databases without relying on generic try/catch. (labels: deployment, content, ci-build; commit: worktree)

## Label: monitoring

- T-793. Add Docker HEALTHCHECK instruction to dist-root/Dockerfile and generated Dockerfile, checking /api/health every 30s with 3 retries. (labels: monitoring, deployment, stability; commit: worktree)
- T-794. Add SIGTERM/SIGINT graceful shutdown handler to start-dist.cjs that forwards the signal to the child Next.js server process before exiting. (labels: monitoring, deployment, data; commit: worktree)

## Label: performance

- T-1036. Mobile homepage LCP uses cached public content, a lighter public session lookup, and immediately visible above-the-fold AI demo content. (labels: performance, ui, testing; commit: worktree)

## Label: reports

- T-1070. E-commerce reports and dashboards recognize explicit Profit and safe retail Cost fields: canonical COGS, gross profit, and gross margin feed report KPIs, recommendations, and the e-commerce dashboard, explicit Profit takes precedence over derived revenue-minus-cost, shipping/marketing/operating costs never classify as COGS, missing metrics stay unavailable, and ClevrSync plus normal CSV/XLSX uploads share the same central semantics. (labels: reports, data, metrics, testing; commit: worktree)
- T-1059. Fix both Profitability report-generation entry points (Profitability Analysis page and Profitability Dashboard Generate Report buttons) against the canonical Profitability analysis so reports generate successfully, register under Reports & Downloads, replay idempotent retries without duplicate charges, and return structured failure explanations while report-generation enforcement tolerates a missing or failing concurrent-analysis limit store. (labels: reports, billing, dashboard, testing; commit: worktree)
- T-1038. Resolve SaaS MRR movement uploads as SaaS subscription movement dashboards and reports with latest active customer MRR, active customer count, movement MRR metrics, persisted report output, and no e-commerce order metrics. (labels: reports, dashboard, data, metrics, testing; commit: 3d4e47dc)
- T-1035. Populate SaaS Executive Report Reporting Period metadata from the recognized SaaS period field without changing SaaS metric calculations or other report families. (labels: reports, data, metrics, testing; commit: worktree)
- T-1034. Fix SaaS Executive Reports so period snapshot customer, new-customer, churned-customer, and churn-rate fields use same-period source semantics without contradicting customer-level event semantics. (labels: reports, data, metrics, testing; commit: worktree)
- T-1033. Fix SaaS Executive Reports so customer count, new customer count, churned customer count, churn rate, and monthly customer snapshots use deterministic SaaS aggregation without requiring optional segmentation fields. (labels: reports, data, metrics, testing; commit: worktree)
- T-1031. Restore dashboard report generation and immediate PDF downloads across SaaS, Profitability, and standard business datasets while preserving Superadmin unlimited access and normal limited-user credit enforcement. (labels: reports, dashboard, testing; commit: worktree)
- T-1030. Restore dashboard profitability report generation with safe request diagnostics, persisted report output, downloadable PDF output, unchanged profitability metrics, and passing report validation gates. (labels: reports, dashboard, testing; commit: worktree)
- T-1015. Derive paired profitability operating profit only from source-backed revenue and complete operating-expense inputs while preserving unavailable gross and net metrics without COGS, interest, or tax. (labels: reports, metrics, testing; commit: 85657ac8)
- T-1014. Local retail reports calculate current stock, reorder status, inventory value, and stock by category from latest store-product inventory snapshots while sales metrics use all transaction rows. (labels: reports, metrics, testing; commit: dfc27c74)
- T-1013. Generic business generated-report executive summaries state available gross profit and gross margin separately from unavailable operating and net profitability inputs. (labels: reports, testing; commit: 50038f35)
- T-1012. Generic business reports resolve invoice identifiers, exact cost fields, and explicit profit fields before building transaction and margin metrics. (labels: reports, metrics, testing; commit: 3eb16fde)
- T-1011. Investor portfolio reports resolve invested amount and latest valuation source columns to amount fields before summing portfolio totals. (labels: reports, metrics, testing; commit: a12bb8ac)
- T-1008. Retail reports calculate category gross margin from reconciled revenue and COGS totals and show Average Order Value only when order semantics are reliable. (labels: reports, metrics, testing; commit: worktree)
- T-1009. Route accountancy ledger PDF generation into ledger KPIs and keep P&L metrics unavailable for debit-credit source datasets. (labels: reports, testing, data; commit: 8655ab35)
- T-1010. Detect strict accountancy ledger schemas during generated-report model resolution so standard uploads with debit, credit, and account or journal evidence route to ledger reporting. (labels: reports, data, testing; commit: 3e747a47)

## Label: mcp

- T-1090. Create and validate a separate temporary CIMD diagnostic plugin archive with the useclevr-mcp-cimd identity from the original 1.0.2 package. (labels: mcp, testing, auth; commit: worktree)
- T-1089. Document the CIMD save-validation mismatch, compare production OAuth behavior, and prepare the OpenAI support request. (labels: mcp, auth, docs; commit: worktree)
- T-1087. Validate CIMD metadata and client-bound redirects, consume authorization codes atomically, and verify the OAuth-to-MCP flow against isolated test data. (labels: mcp, auth, security, testing; commit: worktree)
- T-1088. Reconcile the UseClevr submission publisher and readiness records, isolate OAuth and MCP tests in disposable PostgreSQL, and prepare four source commit groups without publishing artifacts. (labels: mcp, auth, security, testing, docs; commit: worktree)

- T-1053. ChatGPT MCP authentication and scope failures include the MCP challenge metadata that ChatGPT uses to start OAuth account linking. (labels: mcp, auth, security, testing; commit: worktree)
- T-1052. ChatGPT MCP account linking uses OAuth 2.1 authorization, consent, PKCE, signed access-token validation, scope enforcement, and tenant-isolation regression coverage. (labels: mcp, auth, security, testing; commit: worktree)
- T-1051. Expose authorized UseClevr dataset analysis to ChatGPT through a minimal Apps SDK MCP integration that reuses the existing analysis engine and preserves tenant isolation. (labels: mcp, ai, security, testing; commit: worktree)
- T-839. Expose locked demo-account dataset metadata and stored insights through Payload Streamable HTTP MCP for ChatGPT developer-mode testing. (labels: mcp, auth, api, testing, security; commit: worktree)
- T-809. Verify UseClevr MCP token creation, dataset scope enforcement, and audit logging through the app MCP routes. (labels: mcp, testing, security; commit: worktree)
- T-816. Store seeded public, dashboard, and operator FAQ content in the Payload FAQ collection. (labels: mcp, content, faq; commit: worktree)
- T-817. Expose Payload News and FAQ tools through Payload-native MCP API keys while `/api/mcp` serves product datasets only. (labels: mcp, content, api; commit: worktree)
- T-836. Store Payload News cover media through S3-compatible durable storage and apply the Media and MCP API-key migration. (labels: content, upload, data; commit: worktree)

## Label: ai

- T-1122. Show both programs and application buttons when users ask Usy about the partner program generally. (labels: ai, testing; commit: worktree)

- T-1121. Update partner program and category selections when Usy opens another program from the partner application. (labels: ai, testing; commit: worktree)

- T-1120. Explain Work With Us and Reseller & Enterprise in Usy and open the correct public application form for each program. (labels: ai, testing; commit: worktree)

- T-1099. Route multilingual Passport questions to accurate product knowledge and authenticated navigation; distinguish explicit human contact and technical problems. (labels: ai, testing, security; commit: 3cb091fa)

- T-1098. Explain Agent Trust Passport in all eight Usy languages, open the authenticated owner Transparency section, retain contact-flow boundaries, and validate role, navigation, language, and Usy regressions. (labels: ai, ui, testing; commit: worktree)


- T-1076. BYOK requires an added and enabled AI provider before activation: the AI mode card shows "Provider required" with Add-provider guidance, mode saves reject provider-less BYOK, every analysis/assistant/report route returns the specific BYOK provider-required error instead of a generic background failure, cloud fallback runs only when explicitly enabled, and provider keys stay out of responses, errors, and logs, pinned by dedicated regression tests. (labels: ai, api, ui, testing; commit: worktree)
- T-1074. Usy ClevrSync knowledge serves the final connector state: Google Sheets is the only available connector according to the plan entitlement, CSV and Excel are described as normal direct uploads, every tier and all six languages state that OneDrive and SharePoint are not part of the product, and the required connector, Excel-upload, and Google Sheets questions route to product knowledge instead of the contact request flow or upload troubleshooting, pinned by 22 product-knowledge regression tests. (labels: ai, ui, testing; commit: worktree)
- T-1065. Audit dashboard World Map metric semantics so country popups, summary totals, and metric tabs distinguish unavailable order/customer metrics (N/A, disabled tabs) from measured zeros (0), resolve orders only from recognized order/transaction/invoice identity or count fields and customers only from recognized customer/client/buyer identity fields with investor portfolio company records never promoted, and keep datasets as a real count. (labels: ai, business, data, metrics; commit: worktree)
- T-1054. Usy answers approved product questions through deterministic knowledge, routes uploaded-data analysis to the Dataset AI Assistant, and sends confirmed department contact handoffs through the configured n8n webhook. (labels: ai, api, security, workflow; commit: worktree)
- T-1047. Selected-dataset Marketplace questions use Marketplace deterministic routing before generic analytical dispatch for GMV totals, GMV trends, buyer GMV rankings, and seller or merchant GMV rankings. (labels: ai, api, data, metrics, testing; commit: worktree)
- T-1046. Marketplace selected-dataset metric answers label GMV-backed totals, trends, buyer rankings, seller rankings, and missing inventory evidence with Marketplace wording and null evidence semantics. (labels: ai, data, metrics, testing; commit: worktree)
- T-1045. Marketplace Assistant GMV, buyer, seller, period, and missing-inventory answers use marketplace terminology and source-backed null evidence semantics. (labels: ai, data, metrics, testing; commit: worktree)
- T-1044. SaaS Assistant churn indicators drive active-customer, churn-signal, Churned MRR, and net movement answers with current-state and zero-vs-missing semantics. (labels: ai, data, metrics, testing; commit: worktree)
- T-1043. SaaS Assistant specific-intent questions execute deterministic calculations before generic semantic capability explanations. (labels: ai, data, metrics, testing; commit: worktree)
- T-1042. SaaS MRR movement AI Assistant suggestions route through semantic capabilities and deterministic answer execution before appearing in the selected-dataset sidebar. (labels: ai, data, ui, testing; commit: worktree)
- T-1041. Dataset AI Human Control edit opens a multiline response editor modal and saves edits only after explicit confirmation. (labels: ai, ui, accessibility, testing; commit: worktree)
- T-1000. Add session-based Ghost Mode for AI requests so UseClevr skips normal conversation history and content-level AI traces while preserving billing, security, operational metadata, provider routing, Local AI behavior, dataset storage, and dataset isolation. (labels: ai, security, ui, testing; commit: worktree)
- T-992. Strengthen dataset-aware AI analysis with marketplace semantic roles, deterministic dashboard KPIs, governance source disclosure, and Business plan intelligence value copy. (labels: ai, data, dashboard, billing, testing; commit: worktree)
- T-981. Stabilize AI Governance server rendering on fresh installations by applying all AI provider, audit, interaction-trace, and override table dependencies before the page reads governance data. (labels: ai, deployment, stability, testing; commit: worktree)
- T-979. Prevent AI Governance server rendering from crashing when governance tables, settings, providers, audit logs, traces, or override records are missing, and apply the override-table migration during Railway predeploy. (labels: ai, stability, deployment, testing; commit: worktree)
- T-978. Add AI Governance pages, APIs, audit reports, provider status, privacy and compliance readiness, human override controls, and assistant transparency metadata for EU AI Act preparation. (labels: ai, security, reporting, testing; commit: worktree)
- T-962. Classify selected-dataset AI Analyst questions before calculation and resolve requested business metrics with deterministic answers or precise missing-data explanations. (labels: ai, data, metrics, testing; commit: worktree)

## Label: docs

- T-801. Document hotfix path and emergency rollback procedure in GITHUB_WORKFLOW.md. Cover Railway redeploy rollback, revert PR flow, and verification steps. (labels: workflow, deployment, devops; commit: worktree)

## Label: workflow

- T-1117. Revoke disposable partner invitation and onboarding records during eligible account deletion and explain which protected records prevent deletion. (labels: workflow, security, testing; commit: worktree)

- T-1116. Add audited Delete to commercial partner rows, protect accounts with retained records, and verify that eligible account deletion permits registration reuse. (labels: workflow, security, testing; commit: worktree)

- T-1115. Let superadmins delete eligible partner registrations with confirmation and audit logging, and verify same-email registration and preservation of contractual and financial records. (labels: workflow, security, testing; commit: worktree)

- T-1114. Confirm public partner applications and legal identity submissions, show applicants the current agreement review and signing invitation status, and remove runner-owned validation directories after tests. (labels: workflow, ui, testing; commit: worktree)

- T-1110. Provide native email-verified sequential partner signing, immutable agreements, single-use proof sessions, cryptographically attested PDF/evidence archives and separate commercial activation; publish the validated draft review without deployment. (labels: workflow, security, auth, testing, docs; commit: c7eec921)

- T-1109. Audit partner contract configuration and signing controls, keep local signing setup failures retryable, document Railway and Dropbox Sign setup, and publish the locally validated draft review PR without merge or deployment. (labels: workflow, security, auth, testing, docs; commit: af568e8e)

- T-1108. Provide public partner registration, invitation email verification, scoped agreement access, signed-agreement credential setup, private commercial portal views and signed-term commission controls; publish the locally validated review branch without deployment. (labels: workflow, auth, billing, security, testing; commit: 26be67d9)

- T-1102. Finalize approved Global Partner Program policies, audited suspension recovery, controlled pre-termination settlements, stable downgrade grace, and isolated release validation; keep the program disabled. (labels: billing, sales, security, testing; commit: worktree)
- T-1101. Route clear Usy product questions during contact collection through existing knowledge in all eight languages, preserve drafts across topic switches, and verify contact, billing, and support regressions without publication. (labels: ai, workflow, testing; commit: 890c877f)

- T-1100. Validate the existing Usy Passport routing fix, confirm French response contracts, and publish fix/usy-passport-routing for review against beta. (labels: workflow, ai, testing; commit: 0160828b)

- T-1096. Include well-known application routes in typed lint checks so the required release gate validates the public verification route. (labels: quality, testing; commit: worktree)
- T-1094. Remove numeric price examples from the billing-format comment so required pricing validation passes without changing billing behavior. (labels: quality, billing, testing; commit: worktree)
- T-1091. Verify Agent Trust Passport creation, declared fields, edits, reload persistence, stable identity, Assistant UI trace linkage, complete historical fixture-row preservation, cross-account denial, governance section navigation, linked-trace viewing, and compliance export through headless Chrome with two synthetic accounts and disposable local PostgreSQL. (labels: ai, auth, testing; commit: worktree)

- T-1055. Complete Usy Secretariat routing, language, refusal, contact confirmation, and focused regression coverage against the current acceptance criteria. (labels: workflow, ai, security, testing; commit: worktree)
- T-999. Risk Intelligence and Dataset Library management controls select and delete multiple datasets through one confirmed bulk action while preserving single-dataset deletion, active-dataset recovery, and retryable partial-failure handling. (labels: workflow, data, ui, testing; commit: c4c05f3c)
- T-703. Add pre-commit hooks (lint:todos, lint:changelog, lint:secrets, lint:package) and pre-push hooks (types, dist validate, lint, workflows). Verified fully implemented. (labels: workflow, ci-build; commit: worktree)
- T-851. Distribute the project phase map into active and deferred TODO queues with explicit phase gates. (labels: workflow, docs; commit: worktree)
- T-852. Align sales, product, user, and developer descriptions with usable-MVP, sales-validation, AI-differentiation, and platform-expansion phases. (labels: docs, sales, workflow; commit: worktree)

## Label: upload

- T-1073. ClevrSync offers Google Sheets only: the Microsoft OneDrive and SharePoint connectors, their OAuth routes, Graph connector service, token/state stores, connector cards, entitlement flags, env-variable examples, and Microsoft test suites are removed without disabled leftovers, while Google Sheets, direct CSV/Excel upload, upload security, credits, and dataset isolation stay intact. (labels: upload, data, api, testing; commit: worktree)
- T-1069. Accountancy stays the financial overview hub and renders no bookkeeping uploader, bookkeeping package form, or bookkeeping queue; Pre-bookkeeping keeps the one canonical CSV/Excel/PDF-Scan uploader, detects the selected or dropped file format automatically so valid files are never rejected for the wrong active tab, and returns the neutral unsupported-format message for other extensions, with the ownership and format-routing invariants pinned by a regression suite. (labels: upload, ui, workflow, testing; commit: worktree)
- T-1021. Standard CSV and Excel uploads enforce centralized server-side size, type, structure, worksheet-bound, and parser resource limits before heavy file reads. (labels: upload, security, testing; commit: 345a7676)
- T-1020. Ordinary Dataset and Report access enforces requested dataset ownership for the authenticated user and ignores admin or superadmin roles in customer-data routes. (labels: security, data, reports, testing; commit: 090a5718)
- T-1019. Paired Profitability result actions omit single-dataset navigation while keeping Open Profitability, Upload Another File, and report generation actions. (labels: upload, ui, testing; commit: 74e31041)
- T-1018. Profitability refresh routing resolves active parent analysis identifiers before child dataset identifiers and keeps parent-scoped report generation after rich dashboard hydration. (labels: upload, dashboard, reports, testing; commit: 71048656)
- T-1017. Paired Profitability results keep the rich analytics dashboard after async processing and refresh while primary KPIs use canonical operating profit and operating margin. (labels: upload, dashboard, ui, testing; commit: 59c08b37)
- T-1016. Generate Profitability Analysis opens one parent Profitability analysis with revenue and expense source inputs, combined source rows, parent-scoped reports, and refresh-stable routing. (labels: upload, dashboard, reports, testing; commit: 2531129b)
- T-1003. Dataset Library row actions show only the working primary destination and keep selection, bulk deletion, upload, and backend row access unchanged. (labels: upload, ui, testing; commit: worktree)
- T-995. Pre-bookkeeping export workflow guides users to review transactions before accountant export, and Risk Intelligence renders bookkeeping risk insights or graceful problem states without server crashes. (labels: upload, reports, stability, testing; commit: worktree)
- T-994. Accounting AI applies Business Profile tax configuration to VAT prediction, routes uncertain transactions to exception review, stores scoped VAT corrections for future uploads, and exports reviewed VAT audit details. (labels: upload, business, ai, testing; commit: worktree)
- T-993. Hide the broken dataset-detail action on Retail upload success while keeping Open Retail and Upload Another File actions available. (labels: upload, ui, testing; commit: worktree)
- T-991. Upload-credit exhaustion copy uses one shared rule across Standard Upload, Accountancy Upload, upload APIs, usage notices, and Usy so deleting datasets is never presented as a credit-restoring action. (labels: upload, billing, ui, ai, testing; commit: worktree)
- T-990. Accountancy and Pre-bookkeeping uploads reserve, finalize, release, and block upload credits through the central credit engine before parsing any new file. (labels: upload, billing, testing, stability; commit: worktree)
- T-989. Accountancy loads an empty workspace instead of failing when profile, dataset, or focused dataset summary data is absent. (labels: upload, stability, testing; commit: c8d8510)
- T-985. Keep Retail Square OAuth authorization, callback, and post-callback redirects on the deployed app host so the flow does not jump to an unserved apex domain. (labels: upload, payment, auth, testing; commit: worktree)
- T-984. Start Retail Square OAuth through a server-side redirect route and use the canonical production callback URL for both authorization and token exchange. (labels: upload, payment, auth, testing; commit: worktree)
- T-980. Pre-bookkeeping exports require an explicit selected row scope and generate CSV or Excel files whose transaction rows match the chosen filtered, reviewed, or complete dataset count. (labels: upload, reports, testing; commit: worktree)
- T-977. Scope Risk Intelligence dataset selection and calculation to the requested module and selected dataset so Accountancy and Pre-bookkeeping risk views exclude stale, test, duplicate, and cross-module datasets. (labels: upload, data, testing; commit: worktree)
- T-976. Pre-bookkeeping accountant exports generate reviewed CSV, Excel, DATEV, QuickBooks, and Xero files from the selected dataset, and bookkeeping assistant questions return deterministic dataset-grounded answers when providers are unavailable. (labels: upload, ai, reports, testing; commit: worktree)
- T-975. Pre-bookkeeping validation covers CSV, Excel, PDF, receipt, invoice, and bank-export parser paths, and text invoice PDFs produce reviewable bookkeeping rows. (labels: upload, data, testing; commit: worktree)
- T-974. Accountancy upload and review responses validate API data and normalize missing transaction strings before display formatting. (labels: upload, data, quality, testing; commit: worktree)
- T-973. Accountancy review dashboards load CSV, Excel, processing, failed, empty, and legacy datasets with normalized review summary defaults. (labels: upload, data, testing; commit: worktree)
- T-972. Accountancy, Tax, Compliance, and Reporting read Business Profile context from the same saved setup object as the Business Profile wizard. (labels: business, upload, testing; commit: worktree)
- T-966. Show Accountancy Business Profile load failures as a real error state and expose temporary runtime diagnostics for verifying deployed profile data. (labels: business, upload, testing; commit: worktree)
- T-965. Read Accountancy Business Profile context through the same saved Business Profile repository used by the Business page and display the six persisted accounting context fields from that profile only. (labels: business, upload, testing; commit: worktree)
- T-964. Read Accountancy Business Profile context from the organization-scoped Business Profile record and display tax country, currency, fiscal year, VAT or sales tax, payroll, and fixed costs through one normalized profile mapping. (labels: business, upload, testing; commit: worktree)
- T-963. Process Accountancy and Pre-bookkeeping CSV, Excel, PDF, receipt, invoice, and bank-export uploads through type-specific server validation, parsing, extraction, storage, staged UI errors, retry-safe dataset saving, and failed-upload credit protection. (labels: upload, data, testing; commit: worktree)
- T-947. Repair Square OAuth callback routing with a public callback proxy exemption, canonical redirect URI generation, state-owned callback completion, safe redirects, and focused OAuth tests. (labels: upload, api, testing; commit: worktree)
- T-946. Show one Standard Upload success panel with full KPI values, standard dashboard navigation, dataset detail navigation, and upload-another reset behavior while preserving every non-standard upload success flow. (labels: upload, ui, testing; commit: worktree)
- T-943. Delete selected Dataset Library rows through confirmed single or bulk actions with scoped authorization, related-record cleanup, storage cleanup logging, partial-failure reporting, immediate table updates, and refreshed usage counters. (labels: upload, data, security; commit: worktree)
- T-941. Enforce dataset module separation so uploads persist the correct standard, retail, profitability, accountancy, or pre-bookkeeping category and open only in the matching workspace. (labels: upload, data, dashboard; commit: worktree)
- T-910. Show Free plan dataset-limit responses as an informational upgrade state on upload surfaces, with Pro and Business upgrade actions, plan comparison copy, and disabled drag-and-drop until the account upgrades. (labels: upload, billing, ui; commit: worktree)

## Label: billing

- T-1023. Credit top-up checkout authorizes supplied workspace identifiers through the existing workspace membership model before creating payment metadata. (labels: billing, security, api, testing; commit: 7e35aa1d)
- T-1001. Paid plan checkout supports Monthly and Yearly selection for Pro and Business, keeps the selected market unchanged across interval changes, and opens Stripe Checkout only with the matching configured recurring price. (labels: billing, payment, ui, testing; commit: worktree)
- T-986. Keep consumed upload credits in the persistent billing ledger for the current billing period after datasets are deleted, and block additional Free uploads until reset or plan change. (labels: billing, upload, testing; commit: worktree)

- T-935. Limit Demo mode to the Free plan's shared dataset, row, upload, AI-credit, and feature-access rules across backend enforcement and usage displays. (labels: billing, auth, security; commit: worktree)
- T-934. Show Business as a stronger paid plan with 5000 AI credits, 250 datasets, larger uploads, Accounting AI, document processing, dedicated support, and Upgrade to Business CTAs. (labels: billing, ui, content; commit: worktree)
- T-933. Consolidate Subscription, Billing, and Credit Rules navigation into one Subscription Management entry with Overview, Billing, AI Usage & Credits, and Terms & Conditions tabs. (labels: billing, ui, workflow; commit: worktree)
- T-932. Remove Free Trial messaging from public landing and pricing surfaces so the Free plan remains the only free UseClevr entry point. (labels: billing, ui, content; commit: worktree)
- T-931. Simplify customer-facing plan feature lists across pricing, checkout, upgrade, billing, account, upload-limit, assistant, and FAQ surfaces to advertise only current and immediate-release features. (labels: billing, ui, content; commit: worktree)
- T-930. Resolve Business checkout payment readiness from server-side Stripe price configuration, use the Business monthly Stripe price env variable with the legacy fallback, and log missing paid-plan price env names in development. (labels: billing, payment, logging; commit: worktree)
- T-929. Support Pro and Business plan selection in checkout, route Business upgrade actions to the Business package, and send the selected paid plan's Stripe price ID. (labels: billing, payment, ui; commit: worktree)
- T-923. Show Free at €0/month, Pro at €40/month, and Business at €420/month across subscription, billing, checkout, upgrade, pricing, FAQ, assistant, Stripe, and sales surfaces with shared monthly plan pricing as the canonical source. (labels: billing, ui, content; commit: worktree)

## Label: ui

- T-1048. Public pages, public pricing, shared navigation, CTA buttons, footer links, and the Usy assistant stay inside phone, tablet, laptop, and desktop viewports while price labels remain tied to shared billing data. (labels: ui, billing, accessibility, testing; commit: worktree)
- T-1029. The What You're Missing five-step flow keeps every uppercase heading inside its own card across desktop, tablet, and mobile widths without clipping the Understanding label. (labels: ui, accessibility, testing; commit: 5ba59dfd)
- T-940. Show geographic dataset analysis through a professional dark BI world map with real location detection, restrained nodes, flow lines, metric cards, hover tooltips, and a clean no-geography empty state. (labels: ui, data, dashboard; commit: worktree)
- T-938. Show a compact animated multilingual badge in the Usy header with cycling supported languages and a tooltip explaining same-language replies. (labels: ui, ai, accessibility; commit: worktree)
- T-937. Keep Usy replies in the detected supported language and restrict assistant answers to UseClevr business-data workflows with localized refusals for unrelated topics. (labels: ui, ai, content; commit: worktree)
- T-936. Make Usy answer spontaneous multilingual questions with language detection, UseClevr-aware fallback guidance, and updated quick prompt chips. (labels: ui, ai, content; commit: worktree)
- T-928. Show sidebar Analyst Credits from current dataset usage for limited accounts and refresh the sidebar after dataset upload or deletion. (labels: ui, data, billing; commit: worktree)
- T-927. Show the current UseClevr logo as the browser tab favicon from the single `6.svg` asset. (labels: ui, content; commit: worktree)
- T-926. Show Business, Accountancy, and Retail completed sidebar badges from the latest saved Business Profile status and refresh sidebar readiness after profile saves. (labels: ui, business, stability; commit: worktree)
- T-925. Show a global dark glassmorphism cookie consent banner with Accept all, Essential only, and Manage preferences actions, storing reusable consent choices under `useclevr_cookie_consent`. (labels: ui, security, accessibility; commit: worktree)
- T-924. Remove app zoom controls, reset saved zoom preferences, and keep the Usy assistant panel constrained inside the viewport with an always-visible close button. (labels: ui, accessibility, stability; commit: worktree)
- T-922. Prevent upgrade prompts and cards from rendering before app usage, plan, and role state resolves, so admin and superadmin sessions never see automatic Free-plan upgrade flashes on Downloads. (labels: ui, billing, stability; commit: worktree)
- T-921. Provide globally oriented Terms of Service and Privacy Policy pages with working internal legal links, SEO metadata, dark UseClevr styling, GDPR, UK GDPR, CCPA, CPRA, international users, cross-border processing, Stripe payment processing, AI processing, worldwide SaaS subscription terms, and checkout links that use app routes. (labels: ui, content, security; commit: worktree)
- T-916. Position the opened Usy desktop assistant panel lower below the top browser and app header while preserving the avatar, launcher, content, and mobile bottom-sheet layout. (labels: ui, ai; commit: worktree)
- T-917. Keep Usy billing answers on current monthly pricing, naming Pro at €40/month and Business at €420/month without annual pricing guesses. (labels: ui, billing, ai; commit: worktree)
- T-918. Refactor the Usy assistant panel into a premium flex layout with fixed header and input regions, a centered welcome card, fully visible suggestion chips, and a scroll-only conversation area. (labels: ui, ai, accessibility; commit: worktree)
- T-919. Upgrade Usy to a role-aware assistant with route, plan, usage, intent-scored fallback answers, admin-safe guidance, and contextual follow-up chips. (labels: ui, ai, auth, billing; commit: worktree)
- T-920. Extend admin and superadmin Usy into UseClevr Company Brain Lite for platform customers, plans, credits, uploads, errors, AI traces, billing settings, discount rules, MCP tokens, failed analyses, user issues, and platform status. (labels: ui, ai, auth, monitoring; commit: worktree)

## Label: auth

- T-1124. Restore Google Sheets authorization, reconnect, and dataset synchronization in ClevrSync. (labels: auth, api, data, testing; commit: 29aabc5c)

- T-1092. Accept authenticated Passport writes from the configured public app origin through the proxy, enforce browser same-origin metadata and owner-only writes, and provide a read-only migration schema checker. (labels: auth, ai, security, testing; commit: worktree)

- T-1027. Authentication uses the patched Auth.js beta dependency pair so email-password credentials, JWT sessions, protected-route checks, email verification, logout, and Superadmin role handling stay on the existing architecture without critical Auth.js advisories. (labels: auth, security, testing; commit: 23650724)
- T-909. Simplify MVP authentication to email-password, email verification, password reset, and demo login by removing Google and LinkedIn OAuth providers, UI buttons, status routes, environment checks, and unused social-login dependencies. (labels: auth, ui, security; commit: worktree)
- T-908. Prefer the Railway social sign-in environment names for Google and LinkedIn provider setup, keep legacy provider names as fallback aliases, and suppress stale OAuth configuration query errors after provider status loads. (labels: auth, deployment, ui; commit: 000129bf)
- T-907. Hide unconfigured Google and LinkedIn sign-in options on the login page, suppress social-auth configuration alerts when no social provider is enabled, and keep email-password plus demo sign-in available. (labels: auth, ui, stability; commit: worktree)
- T-892. Fix OAuth provider availability detection, sanitized server config logging, exact provider callback paths, and successful social-login dashboard redirects. (labels: auth, deployment, ui; commit: worktree)
- T-891. Fix OAuth callback, sign-out redirect, and generated app-link origins so browser URLs use localhost locally and the active UseClevr host in deployed environments instead of the server bind host. (labels: auth, deployment, ui; commit: worktree)
- T-889. Route email verification delivery through Resend only, expose a guarded Resend status diagnostic, and surface unverified sender-domain failures in server logs. (labels: auth, logging, deployment, testing; commit: worktree)
- T-888. Fix Google and LinkedIn OAuth sign-in by accepting common provider credential env names, requesting email/profile scopes, and using a same-app dashboard callback. (labels: auth, deployment, ui; commit: worktree)
- T-880. Verify Resend provider configuration and sender-domain readiness before verification email sending, and expose a guarded Resend status diagnostic endpoint. (labels: auth, logging, deployment, testing; commit: worktree)
- T-879. Add an env-gated superadmin fallback verification path that keeps platform access available when email delivery fails. (labels: auth, security, deployment; commit: worktree)
- T-878. Log email-password auth milestones and provide Railway diagnostics for signup, verification, login code, and login verification checks. (labels: auth, logging, testing, deployment; commit: worktree)
- T-877. Log sanitized Resend verification email failures and provide a Railway diagnostic send command for provider delivery testing. (labels: auth, logging, deployment, testing; commit: worktree)
- T-876. Send email verification codes through Resend from the configured UseClevr sender using Railway environment variables. (labels: auth, security, deployment; commit: worktree)
- T-875. Implement UseClevr-owned hashed email verification codes for signup and every email-password login before dashboard access. (labels: auth, security, ui; commit: worktree)
- T-874. Require email OTP verification before email-password accounts can sign in and reach dashboard workflows. (labels: auth, security, ui; commit: worktree)
- T-837. Persist locked built-in accounts as database-backed identities for dashboard updates and all upload workflows. (labels: auth, upload, dashboard, data; commit: worktree)

## Label: ai

- T-998. Analyze AI Analyst unusual transaction questions with validated amount fields, IQR outlier evidence, largest-transaction separation, and non-fraudulent review language. (labels: ai, data, testing; commit: worktree)
- T-997. Refuse unsupported AI Analyst expense calculations when selected datasets lack validated expense or cost semantics, and keep COGS plus classified expense analysis working. (labels: ai, data, testing; commit: worktree)
- T-950. Execute dataset-aware assistant KPI questions through a central analytical intent registry with semantic schema mapping, deterministic gross-margin results, capability-filtered suggestions, direct-analysis status, and multi-schema regression coverage. (labels: ai, data, ui, testing; commit: worktree)
- T-949. Present deterministic declining sales segment results as grouped responsive assistant sections with executive summaries, top-three defaults, show-all expansion, and contained result tables. (labels: ai, ui, data, testing; commit: worktree)
- T-948. Answer dataset-aware declining sales segment questions with deterministic complete-period analysis, direct-data fallback output, structured missing-schema errors, and regression coverage for startup SaaS sales data. (labels: ai, data, testing; commit: worktree)
- T-944. Add the Accuracy Engine Phase 1 retrieval foundation with guarded Neon capability detection, retrieval document storage, bounded dataset ingestion, hybrid retrieval, superadmin diagnostics, and tenant-isolation validation. (labels: ai, data, security, testing; commit: worktree)
- T-906. Add Business Intelligence Engine Phase 1 with automatic post-upload profiling, KPI detection, health scoring, risk detection, opportunity detection, summaries, prioritized actions, and deterministic tests. (labels: ai, data, business, testing; commit: worktree)
- T-905. Complete Hybrid AI feature gates for current Lite and MEGA features with backend enforcement and automated entitlement tests. (labels: ai, billing, security, testing; commit: worktree)
- T-904. Apply simplified Hybrid AI MVP feature gates across frontend, backend routes, provider settings, audit activity, helper roadmap actions, blocked-attempt logs, and user-facing upgrade paths. (labels: ai, billing, security, ui; commit: worktree)
- T-903. Add metadata-only Hybrid AI privacy audit logging, AI Assistant privacy status, and user-scoped AI Activity review. (labels: ai, logging, security, ui; commit: worktree)
- T-902. Route the existing AI Assistant through Hybrid AI provider routing, dataset-aware context, fallback rules, local-only cloud blocking, and unified provider status display. (labels: ai, local-ai, data, ui; commit: worktree)
- T-901. Add dataset-aware Hybrid AI Chat with dataset selection, summarized dataset context, backend KPI extracts, provider routing status, and local-only cloud blocking. (labels: ai, local-ai, data, ui; commit: worktree)
- T-900. Add a UseClevr Hybrid AI chat page and API route that use configured AI providers, respect Hybrid AI mode, show provider routing status, and keep provider secrets server-side. (labels: ai, local-ai, api, ui; commit: worktree)
- T-899. Add Hybrid AI provider health checks with classified connection status, bulk enabled-provider validation, model confirmation, masked key previews, and offline-safe routing errors. (labels: ai, local-ai, security, testing; commit: worktree)
- T-898. Add Hybrid AI mode switching with Auto, Offline local-only, and Cloud-only routing, provider health checks before analysis, cloud-blocking offline behavior, and visible provider status states. (labels: ai, local-ai, security, data; commit: worktree)
- T-897. Provide a complete AI Providers settings page with provider list, add/edit dialog, encrypted-key storage, connection testing, detected models, default selector, fallback selector, and priority routing. (labels: ai, ui, security, data; commit: worktree)
- T-896. Route dataset summaries, predictive summaries, analyst narratives, investigation findings, comparison narratives, query explanations, and report chat through configured AI providers with default cloud fallback. (labels: ai, data, reporting; commit: worktree)
- T-895. Integrate the AI Assistant with the universal AI adapter and show provider status for default, fallback, and unavailable provider states. (labels: ai, ui, data; commit: worktree)
- T-894. Reframe the Hybrid AI modal around Phase 1 BYOAI provider setup and mark UseClevr Helper downloads as coming soon until signed binaries exist. (labels: ai, ui; commit: worktree)
- T-893. Implement Phase 1 Bring Your Own AI provider manager with multiple provider types, encrypted keys, connection testing, model discovery, default provider routing, and fallback through the universal adapter. (labels: ai, ui, security, data; commit: worktree)
- T-821. Fix Auth.js 500 on `/api/auth/session` on Railway by setting `AUTH_SECRET` env var on both test and production services. Add `NEXTAUTH_SECRET` fallback to config Zod schema. (labels: auth, deployment, security; commit: worktree)

## Label: business

- T-1104. Extend verified partner applications with company details, manual review decisions and separately evidenced commercial activation, with reseller recruitment and regression coverage. (labels: business, sales, security, testing; commit: worktree)

- T-1039. Implement the authoritative business semantics layer that classifies datasets, maps supported concepts, blocks unsupported KPIs, records lineage, and protects dashboard, AI, and report outputs from unsupported business claims. (labels: business, data, metrics, ai, reporting; commit: worktree)
- T-987. Route Accountancy, Business, Tax, Compliance, and Reporting Business Profile context through one current-tenant loader, and show profile load failures separately from missing field values. (labels: business, reporting, caching; commit: worktree)
- T-968. Load saved Business Profile data for built-in dashboard accounts without failing on profile table columns that are absent from the deployed database. (labels: business, auth, api, testing; commit: worktree)
- T-967. Log Accountancy Business Profile load diagnostics with authenticated request status, organization lookup result, response shape, query stage, and stack traces for deployed backend failures. (labels: business, logging, testing; commit: worktree)
- T-882. Refine Business Profile setup into a polished SaaS onboarding flow with context-aware copy, intelligent examples, clear validation, accessible navigation, and a stronger completion state. (labels: business, ui, accessibility; commit: worktree)
- T-867. Expand Business Profile setup into a professional multi-step wizard with conditional tax, payroll, insurance, fixed-cost, margin, cash-reserve, and growth questions for uploaded-data analysis context. (labels: business, ui, data; commit: worktree)
- T-865. Accountancy shows a pre-bookkeeping empty state, document-upload and package-generation actions, accountant handoff fields, and saved Business Profile accounting context for new-user workflows. (labels: business, ui, workflow; commit: worktree)
- T-863. Move business profile and accountancy operator workflows into Payload, preserve dashboard data ownership and calculations, and provide tabbed credentials, Google, and LinkedIn admin registration and sign-in. (labels: business, reporting, auth, ui; commit: worktree)

## Label: dashboard

- T-1068. The expanded Risk Intelligence finding opens business-first — What happened (baseline → current comparison cards with absolute and relative change), Why <severity> (measured value, threshold, score, threshold ladder, interpretation), Recommended investigation — with the exact scoring formulas, source columns, row scope, and unavailable evidence behind a secondary "Technical calculation details" disclosure, responsive stacking, visible focus states, and text-carried severity. (labels: dashboard, ui, quality; commit: worktree)
- T-1067. Every triggered Risk Intelligence rule shows deterministic evidence — what happened, measured value, baseline, absolute and relative change, compared periods, crossed threshold with all severity bands, severity and score reasoning with the exact category formula, business interpretation, and suggested investigation — and the internal ranking value (score × rule weight) renders as a labeled weighted contribution instead of a naked impact number. (labels: dashboard, data, metrics, quality; commit: worktree)
- T-1050. Dashboard Dataset Library openings preserve the clicked dataset ID through navigation, selected dashboard statistics, semantic analysis, reports, and AI activity without falling back to another dataset. (labels: dashboard, data, testing; commit: worktree)
- T-1004. Executive Daily Health mounts Generate Report on the default dashboard by using the latest reportable dashboard dataset when no dataset is explicitly selected. (labels: dashboard, reports, ui, testing; commit: worktree)
- T-1002. Executive Daily Health shows the existing Generate Report action beside View Full Daily Brief and scopes report generation to the active dashboard dataset. (labels: dashboard, reports, ui, testing; commit: worktree)
- T-942. Render Executive Dashboard tab content in-place without route navigation, page reloads, anchor scrolling, or automatic viewport jumps. (labels: dashboard, ui, stability; commit: worktree)
- T-939. Keep the main Dashboard free of retail-specific reports, route categorized uploads to their correct workspaces, and store dataset category metadata for standard, retail, accountancy, and profitability uploads. (labels: dashboard, upload, reporting; commit: worktree)
- T-885. Apply global authenticated page spacing, visible-field Business Profile completion, and role-aware analyst credit limits across dashboard upload, analysis, and report workflows. (labels: dashboard, billing, business, ui; commit: worktree)
- T-884. Fix dashboard report-header greeting clipping and Business Profile completion badges so visible completed fields show 100%. (labels: dashboard, business, ui; commit: worktree)
- T-883. Fix Dashboard 2.0 TypeScript build blockers so the personalized business dashboard compiles and production builds complete. (labels: dashboard, ci-build, quality; commit: worktree)
- T-881. Render the authenticated dashboard as a personalized AI retail business report with real-data KPIs, inventory intelligence, ABC analysis, and prioritized recommendations. (labels: dashboard, reporting, business, ui; commit: worktree)
- T-869. Show Business and Accountancy sidebar onboarding badges with Required, percentage, and completed states that point incomplete users to the setup workflows. (labels: dashboard, ui, business; commit: worktree)
- T-843. Manage owner-scoped business profiles and dataset uploads through authenticated Payload views, and manage dashboard support records through the native Payload Issues collection. (labels: dashboard, business, upload, ui; commit: worktree)
- T-844. Add Payload admin modal entry points for the dataset-aware AI Assistant and Hybrid AI workflows. (labels: dashboard, ai, local-ai, ui; commit: worktree)
- T-838. Complete ownership-safe dashboard data mutation flows and align Payload admin surfaces with dashboard design tokens. (labels: dashboard, data, business, content, ui, testing; commit: worktree)

## Label: deployment

- T-814. Add two-line README.md for dist branch explaining deployment structure and recovery procedures. (labels: deployment, docs, workflow; commit: worktree)

## Label: ui

- T-915. Show contextual follow-up suggestion chips below the latest Usy answer so users always have clear next-step questions after each response. (labels: ui, ai, faq; commit: worktree)
- T-914. Tighten Usy header spacing, reduce avatar pulse radius, brighten cyan-lilac suggestion buttons, and balance the assistant panel without reintroducing support-form fields. (labels: ui, ai, accessibility; commit: worktree)
- T-913. Polish Usy with stronger UseClevr colors, larger non-overlapping avatar placement, multi-layer breathing glow, cleaner companion copy, modern chat bubbles, prompt-style input, and no embedded support form. (labels: ui, ai, accessibility; commit: worktree)
- T-912. Replace the floating Help Chat with Usy, the UseClevr AI Business Intelligence Assistant, including avatar-led welcome, suggestion chips, prompt-style input, Hybrid AI attempt, and UseClevr knowledge fallback. (labels: ui, ai, faq; commit: worktree)

- T-873. Remove setup progress and guided tour popups, stop guided-tour visit tracking, and keep onboarding indicators focused on Business Profile, Accountancy, Dataset Upload, and Analysis. (labels: ui, dashboard, workflow; commit: worktree)
- T-872. Add consistent page-header spacing on Downloads, Datasets, Business, Accountancy, and Retail pages so main content starts below the top navigation with readable separation. (labels: ui, dashboard; commit: worktree)
- T-870. Simplify display controls to a compact Light Mode and Dark Mode theme control with dark mode as the default and saved preferences. (labels: ui, dashboard, accessibility; commit: worktree)
- T-868. Show Account settings as a wide control center with Profile, Company, Subscription, Security, account status, completion indicators, and a Continue Setup action. (labels: ui, dashboard, billing; commit: worktree)
- T-842. Align the Payload admin shell with the dashboard hierarchy using a left main-menu sidebar, topbar, page header, body subheader, centered content area, and responsive right information panels. (labels: ui, content, dashboard, accessibility; commit: worktree)
- T-828. Apply gradient background style to login panel matching affiliate page bottom CTA section. (labels: ui, auth, dashboard; commit: worktree)
- T-829. Add smooth theme transition with fade-in-out animation on root layout for light/dark mode changes. (labels: ui, accessibility, workflow; commit: worktree)
- T-830. Add dark-mode-aware accessibility icons grid including eye-dropper, zoom-in, zoom-out, a11y, and voice-control icons. (labels: ui, accessibility, dashboard; commit: worktree)
- T-832. Simplify topbar section panels to show only action links without header or description sections. (labels: ui, dashboard, accessibility; commit: worktree)
- T-834. Add password-reveal for built-in accounts on login page - hidden by default, shows with "edely" password. (labels: ui, auth, security; commit: worktree)

## Label: content

- T-737. Set up Payload Phase 0 with minimal admin content editing for news, homepage, privacy, terms, demo CMS accounts, and shared PostgreSQL migration flow. (labels: content, auth, payment, deployment; commit: worktree)

## Label: ci-build

- T-1026. CI validation pins external GitHub Actions to immutable upstream commit SHAs and fails on moderate-or-higher dependency audit findings. (labels: ci-build, security, testing; commit: e834d44a)
- T-791. Supply a deterministic CI-only authentication secret to source validation and generated deployment builds so required environment validation and smoke tests complete. (labels: ci-build, auth, deployment; commit: 4b99e59d)
- T-783. Keep the Next.js production proxy entry intact so webpack builds complete middleware finalization. (labels: ci-build, deployment; commit: worktree)
- T-739. Add workflow check-name golden validation, bot-driven golden refresh, and fail-fast pre-push workflow guarding against stale required job names. (labels: ci-build, deployment, workflow; commit: worktree)

## Label: ai

- T-887. Unlock Hybrid AI Lite and Hybrid AI MEGA modules from one shared UseClevr Helper installation through subscription-based module flags. (labels: ai, local-ai, billing, ui; commit: worktree)
- T-886. Implement UseClevr Helper as the branded local Hybrid AI bridge with protected helper downloads and private-analysis chat status. (labels: ai, local-ai, security, ui; commit: worktree)
- T-871. AI Assistant generates at least 10 contextual suggested questions automatically after dataset selection, caches them per dataset, and shows fallback questions when generation fails. (labels: ai, data, ui; commit: worktree)
- T-864. Retail Inventory Analyst shows every product-specific stock, sales, profit, margin, last-sale, order, and owner-action detail row in scrollable low-stock, dead-stock, and top-profit result cards. (labels: ai, data, ui; commit: worktree)

- T-781. Keep each analysis request scoped to the signed-in user's selected dataset without shared server memory between requests. (labels: ai, auth, data, api; commit: worktree)
- T-784. Keep assistant calculations limited to verified dataset values and name missing columns instead of inventing proxy costs, lifespans, or performance values. (labels: ai, data, quality; commit: worktree)
- T-435. AI interaction docs define the all-text-files current-state language rule and instruction maintenance checklist. (labels: ai, data, upload, docs; commit: 53deaed7)
- T-411. The last inline table in `ResultPreview` (`ai-assistant-workspace.tsx`) refactored to use the shared `DataTable` component. (labels: ai, dashboard, ui, data; commit: 53deaed7)
- T-363. Per-page loading and error states added for datasets, settings, business, assistant, tickets, accountancy, and admin sections. (labels: ai, dashboard, ui, business; commit: 53deaed7)
- T-356. AI assistant generates data-aware suggestions through the right sidebar Generate button, stored globally in the database via `appSettings` key `suggestions_global`, and all chat responses route through Google AI (Gemini) for unique per-request answers. (labels: ai, api, dashboard, ui; commit: 53deaed7)
- T-352. AI assistant page layout replaced cascading `min-h-screen` with a proper flex height chain: app layout main uses `flex min-h-[calc(100vh-4rem)] flex-col`, assistant layout and workspace use `flex flex-1` to fill the viewport accounting for the fixed topbar height. (labels: ai, dashboard, ui, workflow; commit: 53deaed7)
- T-328. AI assistant page layout rewritten - left-right sidebar structure, sticky footer, generate suggestions button, dataset selection in left sidebar. (labels: ai, dashboard, ui, data; commit: 53deaed7)
- T-280. Document common development task prompt templates. (labels: ai, docs, todo, workflow; commit: 53deaed7)
- T-281. Document user-AI communication patterns. (labels: ai, docs; commit: 53deaed7)
- T-282. Document future AI collaboration guidelines. (labels: ai, docs, todo; commit: 53deaed7)
- T-297. Dashboard users can open the AI Assistant from the sidebar, select a dataset, and ask follow-up business questions in one workspace. (labels: ai, dashboard, ui, business; commit: 53deaed7)
- T-489. AI interaction trace storage — added `aiInteractionTraces` table to Drizzle schema and fire-and-forget trace logging in the analyze route. (labels: ai, api, dashboard, ui; commit: 545be481)
- T-490. AI interaction history UI — history tab in AI Assistant workspace sidebar shows past questions with provider, date, and feedback status. (labels: ai, dashboard, ui, workflow; commit: 545be481)
- T-491. AI provider indicator — provider name shown in assistant message header next to "AI Analyst" label. (labels: ai, workflow; commit: 545be481)
- T-492. AI response feedback — thumbs-up/thumbs-down buttons on each assistant response, stored via `/api/assistant/feedback`. (labels: ai, api, ui; commit: 545be481)
- T-494. AI interaction export — CSV and JSON export of full conversation history via `/api/assistant/export`. (labels: ai, api, data, upload; commit: 545be481)
- T-497. AI interaction search — search tab with full-text search across past prompts and responses via `/api/assistant/search`. (labels: ai, api, search, docs; commit: 545be481)
- T-498. AI prompt version tracking — `getCurrentPromptVersion()` in `src/lib/ai/ai-trace.ts` tags each trace with the prompt template version. (labels: ai, docs, workflow; commit: 545be481)
- T-500. AI interaction anonymization — `anonymizeUserTraces()` strips email patterns from stored prompts and responses. (labels: ai, api, docs, workflow; commit: 545be481)
- T-504. AI interaction re-run with different provider — re-run button on each history entry calls `askAssistant()` with the stored prompt. (labels: ai, ui, docs, workflow; commit: 3e8d4602)
- T-293. Dashboard language feature implemented with language selector in topbar, LanguageProvider context, and Google Translation service with caching. Language context enhanced with `translate` function for dynamic Google Translation API calls. (labels: ai, api, dashboard, ui; commit: 53deaed7)

## Label: api

- T-1058. Route ClevrSync Google OAuth browser redirects through one safe public-origin resolver so authorization redirect_uri, token-exchange redirect_uri, success, and error callbacks all resolve from the canonical public app URL and never from Railway's internal 0.0.0.0:8080 bind origin, with the resolver rejecting internal hosts and falling back to app.useclevr.com in production while localhost development stays intact. (labels: auth, api, deployment; commit: worktree)
- T-1022. The external Public AI API returns a generic production 404 before exposing authentication, action, or dataset-processing behavior. (labels: api, security, ai, testing; commit: 7981ac1e)
- T-786. Remove orphaned dataset comparison, alert, and live-refresh API routes that expose non-persistent or no-op production behavior. (labels: api, data, quality; commit: worktree)
- T-782. Require authentication and dataset ownership for upload and direct dataset query operations. (labels: api, auth, upload, security; commit: worktree)
- T-598. Remove remaining `any` types in API routes — replaced `any` types in `src/app/api/analyze/route.ts` with proper types. (labels: api, workflow; commit: 5b62cb31)
- T-428. Add streaming responses to `/api/chat` using `ReadableStream` and `TextEncoder` for incremental display and abort support. (labels: api; commit: 53deaed7)
- T-309. Language context enhanced with `translate` function using Google Translation API. (labels: api; commit: 53deaed7)

## Label: auth

- T-790. Keep Railway credential login on the public request host and confirm the authenticated session before the login page reports invalid credentials. (labels: auth, deployment, security; commit: 26e5fc63)
- T-787. Stop signed-out dashboard rendering before nested layouts access session data and prevent the datasets page from loading another account as demo content. (labels: auth, data, security; commit: worktree)
- T-499. AI trace retention policy — configurable via superadmin `GET/POST /api/admin/ai-trace-retention`, stored in `appSettings` table. (labels: auth, ai, api, dashboard; commit: 545be481)
- T-600. Remove unused imports and dead code — cleaned up unused imports and unused variables like `oauthAccount` in actions. (labels: auth, accessibility; commit: 5b62cb31)
- T-589. Create shared `requireAuth()` helper — created `src/lib/auth/require-auth.ts` containing throwing `requireAuth` and functional `requireAuthResult` helper functions, and updated all server action call sites. (labels: auth, api, data, faq; commit: 72b947d6)
- T-585. Merge duplicate FAQ and Mentoring pages — removed custom accordion from public FAQ and replaced it with canonical in-app FaqList; consolidated duplicated experts and session types from mentoring-client to mentoring-store. (labels: auth, business, faq; commit: 72b947d6)
- T-556. Business Mentoring AI tracing records booking events in the aiInteractionTraces table for session recommendations and follow-ups. (labels: auth, ai, dashboard, ui; commit: eace3e2d)
- T-555. Business Mentoring sales documentation created with target segments, session type pricing, and sales script reference. (labels: auth, business, sales, docs; commit: eace3e2d)
- T-554. Business Mentoring developer guide created with API routes, database schema, and integration points for MentoringSession table. (labels: auth, api, dashboard, ui; commit: eace3e2d)
- T-553. Business Mentoring user guide created with session types, expert qualifications, booking process, and pricing tiers. (labels: auth, business, docs, workflow; commit: eace3e2d)
- T-551. Business Mentoring feature: MentoringSession DB schema, CRUD API routes (`/api/mentoring/sessions`, `/api/mentoring/experts`), dashboard UI with booking dialog, session list, and cancel, plus 5 expert mentor profiles. (labels: auth, api, dashboard, ui; commit: eace3e2d)
- T-386. API routes use a shared `requireSession` helper that extracts auth, checks expiry, and returns a consistent 401 shape instead of inline session checks. (labels: auth, api, faq; commit: 53deaed7)
- T-350. Combine sign-in and sign-up into one tabbed authentication page. (labels: auth; commit: 53deaed7)
- T-349. Restore demo and social sign-in actions on the login page. (labels: auth, api, sales; commit: 53deaed7)
- T-342. Fix dashboard search overlay, role-filtered results, links, and chat search context. (labels: auth, dashboard, search; commit: 53deaed7)
- T-283. Use database-backed progress and seen state for dashboard onboarding, make social login buttons create local user/profile records when providers are configured, and onboarding/activity actions save to the activity feed. (labels: auth, ai, dashboard, ui; commit: 53deaed7)
- T-241. Keep public login errors inline, let visitors submit public contact requests without sign-in, and show legal links from public/auth footers. (labels: auth, api, content; commit: 53deaed7)
- T-502. AI interaction benchmarking dashboard — superadmin page at `/app/admin/ai-benchmarking` compares provider latency, error rate, satisfaction. (labels: auth, ai, dashboard, workflow; commit: 545be481)
- T-503. AI latency and cost per interaction — latency tracked per trace, aggregate metrics shown in superadmin analytics and benchmarking pages. (labels: auth, ai, data; commit: 3e8d4602)
- T-495. AI trace analytics dashboard — superadmin page at `/app/admin/ai-traces` shows total queries, provider distribution, error rate, latency, top queries. (labels: auth, ai, dashboard, workflow; commit: 545be481)
- T-307. Topbar reordered: Hybrid AI button moved left, notice icon placed before logout. (labels: auth, local-ai, ai, dashboard; commit: 53deaed7)

## Label: billing

- T-866. Upgrade to Pro modals show selected plan pricing, expose a secure checkout action, create Stripe Checkout sessions directly, and show visible checkout errors when payment setup fails. (labels: billing, payment, ui; commit: worktree)

- T-785. Give signed-in accounts a 14-day analyst trial from account creation, preserve two free credits after the trial, and require authentication for usage and checkout account actions. (labels: billing, auth, security; commit: worktree)
- T-540. Sales one-pager created from project brief, business case, product description, and marketing plan. (labels: billing, business, reports, sales; commit: 3e8d4602)
- T-429. Split 906-line chat route into focused modules: validation, SQL executor, explanation, fallback, and utils. (labels: billing, api, data, testing; commit: 53deaed7)
- T-403. Superadmin `Admin` section added to topbar before Credits section, conditionally rendered via `session?.user?.role`. (labels: billing, auth, dashboard, ui; commit: 53deaed7)
- T-401. Sidebar collapse toggle button added to topbar after Credits section (no border), synchronises state via custom event. (labels: billing, dashboard, ui; commit: 53deaed7)
- T-400. dashboard: topbar - dedup credit number in topbar and show wording (labels: billing, dashboard, ui; commit: 53deaed7)
- T-357. Free-tier analyst credit consumption increments the usage counter (`consumeAnalystCredit`), and `requireAnalystCredit` enforces the limit by throwing. (labels: billing, data; commit: 53deaed7)
- T-345. Improve dashboard sitemap guide with clickable site-plan wireframe. (labels: billing, dashboard, docs, workflow; commit: 53deaed7)
- T-324. Add contact sales button to billing page (sales@useclevr.com). (labels: billing, ui, sales; commit: 53deaed7)
- T-332. Topbar sidebar secondary menu - Account moved to secondary panel above credits, profile combined with settings as Account. (labels: billing, dashboard, ui, business; commit: 53deaed7)
- T-312. Support dedicated business, business entity, and country tax profile storage with multi-business listing rows, archive and restore state, and subscription-tier business limits. (labels: billing, api, business, data; commit: 53deaed7)
- T-311. Promote Business Profile from settings into a top-level Business workspace with a listing table, workspace subpages, updated setup progress links, and aligned planning notes. (labels: billing, dashboard, ui, business; commit: 53deaed7)
- T-298. Complete business profile review, setup progress tracking, the setup tour, sidebar links, dashboard FAQ actions, plan suggestions, and TODO retirement updates. (labels: billing, dashboard, ui, business; commit: 53deaed7)
- T-126. Use shared read-first tables with focused row edit pages for admin customer, customer level, and discount pages. (labels: billing, dashboard, ui, data; commit: 53deaed7)
- T-233. Show dashboard notices in a topbar inbox with recent product activity, user activity history, super-admin total activity, and subscription-focused credit access. (labels: billing, dashboard, ui, notice; commit: 53deaed7)
- T-493. "How AI Analysis Works" user guide — updated `docs/AI-interaction/user-guides/user-guide.md` with architecture explanation, provider indicator, feedback, history, and export guidance. (labels: billing, ai, data, reports; commit: 545be481)
- T-501. AI data-usage transparency notice — dismissable notice bar in chat area explains aggregated metrics only, no raw row data sent. (labels: billing, ai, data, notice; commit: 545be481)

## Label: business

- T-339. Move review and info panels from business profile to business main page (profile summary and review sections). (labels: business, data, upload, workflow; commit: 53deaed7)
- T-541. Demo datasets prepared: SaaS revenue H1 2025 (32 rows, founder/SME demo) and beverage sales Q1 2025 (36 rows, e-commerce/consultant demo). (labels: business, data, sales, workflow; commit: 3e8d4602)
- T-513. Company Setup Wizard created: 8-step form component, types/validation in company-setup.ts, route at `/app/business/setup`, Setup link in business-nav.tsx. (labels: api, business, testing; commit: 3e8d4602)
- T-561. CompanyCalculationContext module computes 7 adjusted KPIs (gross revenue, net profit, profit margin, operating costs, tax estimate, cash flow, revenue growth) with high/medium/low confidence labels and missing-input warnings. (labels: business, data, workflow; commit: eace3e2d)
- T-219. Move static files into `src/assets/` and serve them through `/assets/...`. (labels: business, data, upload; commit: 53deaed7)

## Label: ci-build

- T-512. Type check verified: all new AI tracing and MCP files pass with zero errors. (labels: ci-build, mcp, ai, data; commit: 3e8d4602)
- T-675. Document Mock AI usage, tracing behavior, and local-only boundaries for AI-agent workflows. (labels: ci-build, billing, local-ai, ai; commit: d8d24e66)
- T-591. Normalize pnpm version constant between ESM and CJS configs — updated CJS `app-config.cjs` requiredPackageManager to match ESM requiredPackageManager with the hash. (labels: ci-build; commit: 72b947d6)
- T-578. Remove dead turbo.json and turbo devDependency — verified turbo.json and turbo are completely removed from package.json devDependencies. (labels: ci-build; commit: 72b947d6)
- T-579. Consolidate overlapping build aliases in package.json — kept only canonical scripts, removing duplicate and confusing build/prod/preview aliases. (labels: ci-build, workflow; commit: 72b947d6)
- T-534. MCP tools integrated into analyze route via `buildMCPToolsPrompt` and `analyzeWithMCP` in integration.ts with trusted wrapper functions. (labels: ci-build, mcp, ai, api; commit: 3e8d4602)
- T-417. Consolidate `ci-beta.yml` into `ci.yml` — removes one workflow file and prevents duplicate CI runs on beta pushes. (labels: ci-build, data, upload, workflow; commit: 53deaed7)
- T-421. Extract duplicated CI job steps into shared reusable workflow and composite action. (labels: ci-build, workflow; commit: 53deaed7)
- T-415. Requirements and unreleased changelog text use direct current-state language for product behavior. (labels: ci-build, docs, workflow; commit: 53deaed7)
- T-365. ESLint configuration expanded with `no-console`, `@typescript-eslint/no-explicit-any`, and unused-disable-directive reporting. (labels: ci-build, reports; commit: 53deaed7)
- T-269. Link promoted GitHub issues back to local task IDs and release targets. (labels: ci-build, todo, workflow; commit: 53deaed7)
- T-270. Define which CI outputs should be attached to GitHub Releases. (labels: ci-build, workflow; commit: 53deaed7)
- T-277. Document common git command patterns for repeatable local workflows. (labels: ci-build, dashboard, ui, docs; commit: 53deaed7)
- T-264. Add dashboard topbar onboarding, shared activity popup behavior, TODO retirement guidance, and GitHub issue/project/release guidance. (labels: ci-build, dashboard, ui, notice; commit: 53deaed7)
- T-222. Update npm and pnpm dependencies for the current app baseline. (labels: ci-build; commit: 53deaed7)
- T-239. Dispatch branch maintenance after auto-merged release pull requests merge. (labels: ci-build, api, workflow; commit: 53deaed7)
- T-436. Optimized CHANGELOG.md [Unreleased] section: reordered sections, optimized entries for present-action language and user benefit. (labels: ci-build, docs, workflow; commit: 53deaed7)
- T-593. Add src/lib/cms/\*\* to eslint ignore list — eslint now ignores the CMS planning directory that tsconfig excludes, preventing parsing errors against non-existent types. (labels: ci-build, billing, todo, content; commit: 411e4d14)
- T-359. POST API routes for chat, analyze, query, datasets, and tickets validate request bodies with Zod schemas using a shared `validateOrError` helper in `src/lib/validation.ts`. (labels: ci-build, api, dashboard, data; commit: 53deaed7)
- T-590. Consolidate `ValidationResult` into `Result` type — removed the duplicate structurally identical types from `src/lib/validation.ts` and updated `validateOrError` return type. (labels: ci-build, testing; commit: 72b947d6)

## Label: dashboard

- T-383. Dataset detail page paginates through the `datasetRows` table instead of loading all rows from the JSONB column. (labels: dashboard, ui, data; commit: 53deaed7)
- T-409. Upload server action now writes rows to `datasetRows` table so the dataset detail page displays paginated data instead of showing empty rows. (labels: api, dashboard, ui, data; commit: 53deaed7)
- T-408. FAQ page contains no inline issue form — only links to `/app/tickets` and `/contact`. (labels: dashboard, faq; commit: 53deaed7)
- T-331. Accountancy sidebar menu added with Receipt icon and database-connected main page with overview panels. (labels: dashboard, ui, business, data; commit: 53deaed7)
- T-566. Refactor topbar panels to icons-only with tooltips. Replace Popover backgrounds with transparent overlays and add tooltip labels that appear on hover for narrow icon buttons. (labels: dashboard, ui, data; commit: a3a308b6)
- T-567. Move sidebar toggle from topbar to the AppSidebar component. Relocate the TopbarSidebarToggle button into the sidebar header for desktop view and keep mobile toggle in place. (labels: dashboard, ui; commit: a3a308b6)
- T-543. Demo scripts created for founder (5min), SME owner (7min), consultant (5min), accountancy-prep (3min), and full product tour (10min) sales conversations. (labels: dashboard, business, sales, workflow; commit: 3e8d4602)
- T-542. Screenshot guide created listing 20 public and dashboard pages with capture standards and priority order. (labels: dashboard, testing, docs, workflow; commit: 3e8d4602)
- T-410. Business page verified functional — metrics, DataTable, profile/review panels, archive/restore all work with no type errors. (labels: api, dashboard, ui, business; commit: 53deaed7)
- T-404. Notification sidebar feature already present via `TopbarNoticeActivityDrawer` — bell icon in topbar opens a modal sidebar with notices and activity feed. (labels: dashboard, ui, notice, workflow; commit: 53deaed7)
- T-402. App version already shown in topbar next to logo (v{version}); changed from `hidden sm:inline` to always visible. (labels: dashboard, ui; commit: 53deaed7)
- T-399. dashboard: topbar - logo bigger without margin and border (labels: dashboard, ui; commit: 53deaed7)
- T-360. Dataset upload stores parsed rows in the dedicated `datasetRows` table via batched inserts instead of the single JSONB column. (labels: dashboard, ui, data, upload; commit: 53deaed7)
- T-355. Dashboard page layout uses consistent flex-based heights across settings, business, accountancy, datasets, admin, and all sub-pages - `min-h-screen` replaced with `flex-1` in 20+ page wrappers. Navigation lives only in the left sidebar and horizontal sub-page bars. (labels: dashboard, ui, business, data; commit: 53deaed7)
- T-348. Normalize dashboard business overview, dataset library, and downloads table flows. (labels: dashboard, ui, business, data; commit: 53deaed7)
- T-344. Add dashboard sitemap docs, account subpage bar, table consistency, and full-height topbar targets. (labels: dashboard, ui, docs; commit: 53deaed7)
- T-337. Create accountancy-nav.tsx subpages bar component with Overview, Reporting, Tax, and Compliance links. (labels: dashboard, business, reports; commit: 53deaed7)
- T-326. Topbar menu simplified - single icon items without subpanels, spread layout, clean navigation. (labels: dashboard, ui, workflow; commit: 53deaed7)
- T-329. Dataset table unified - action bar header with business-related stat panels (total datasets, avg revenue, ready count) instead of row/column counts. (labels: dashboard, ui, business, data; commit: 53deaed7)
- T-330. Business menu pages fixed - overview panels for business metrics, auto-start add business flow when empty, sidebar selection persistence. (labels: dashboard, ui, business, data; commit: 53deaed7)
- T-313. Use a table-first dashboard ticket queue with row edit pages and a separate new ticket page. (labels: dashboard, ui, data, todo; commit: 53deaed7)
- T-204. Add coming-soon mobile app buttons, social placeholders, the user panel, and Terms access to the dashboard sidebar footer. (labels: dashboard, ui; commit: 53deaed7)
- T-245. Add project audit and testing guides for repeatable start-to-finish review. (labels: dashboard, ui, testing, docs; commit: 53deaed7)
- T-265. Let small-screen dashboard users reopen onboarding from the topbar Process button. (labels: dashboard, ui, workflow; commit: 53deaed7)
- T-267. Show loading and error states in topbar notices and the activity popup when recent activity cannot be fetched. (labels: dashboard, ui, notice; commit: 53deaed7)
- T-224. Refresh the docs landing page and onboarding docs. (labels: dashboard, docs; commit: 53deaed7)
- T-301. Fix ticketing so super admins can send messages and admin notes show admin name and timestamp. (labels: dashboard; commit: 53deaed7)
- T-304. App version text added under Terms & Conditions in sidebar. (labels: dashboard, ui; commit: 53deaed7)
- T-306. Social panel title removed from sidebar. (labels: dashboard, ui; commit: 53deaed7)
- T-308. Hover color contrast improved in dashboard FAQ actions (hover:bg-accent/50). (labels: dashboard, ui, accessibility, faq; commit: 53deaed7)
- T-560. Business Profile pre-accounting: company setup persistence via JSONB column on businesses table, API route (GET/PUT/DELETE /api/business/setup), wizard wired to save/load, missing-data warnings on business overview page. (labels: api, dashboard, ui, business; commit: eace3e2d)

## Label: data

- T-1032. Add schema-flexible SaaS semantic profiling, subtype detection, capability-driven metrics, and report routing without changing non-SaaS dataset behavior. (labels: data, ai, metrics, reports; commit: worktree)
- T-961. Implement the Universal Forecast and Scenario Intelligence Engine with forecast model registration, confidence intervals, scenario simulation, evidence-backed forecast profiles, statistics, and EDIE/BIE integration. (labels: data, ai, dashboard, testing; commit: worktree)
- T-960. Implement the Universal Business Recommendation Engine with recommendation rule registration, evidence-backed action profiles, priority scoring, dependency mapping, duplicate detection, statistics, and EDIE/BIE integration. (labels: data, ai, dashboard, testing; commit: worktree)
- T-959. Implement the Universal Insight Generation Engine with insight rule registration, evidence-backed insight profiles, priority scoring, duplicate detection, statistics, and EDIE/BIE integration. (labels: data, ai, dashboard, testing; commit: worktree)
- T-958. Implement the Universal Intelligent Dashboard Composer with widget library registration, widget selection, responsive layout metadata, dashboard profile statistics, confidence evidence, and EDIE/BIE integration. (labels: data, ai, dashboard, testing; commit: worktree)
- T-957. Implement the Universal KPI Discovery Engine with configurable KPI definitions, dependency-aware availability, evidence scoring, profile statistics, plugin registration, and EDIE profile integration. (labels: data, ai, dashboard, testing; commit: worktree)
- T-956. Implement the EDIE business maturity intelligence engine with maturity dimensions, growth-stage scoring, complexity analysis, readiness scores, statistics, and pipeline integration. (labels: data, ai, testing; commit: 69ed9da9)
- T-955. Implement the EDIE relationship intelligence engine with key detection, cardinality analysis, relationship graph output, explainable confidence scoring, and pipeline integration. (labels: data, ai, testing; commit: 36f2fe00)
- T-954. Implement the Enterprise Dataset Intelligence entity scanner with registry-driven entity types, pattern recognition, cross-column validation, duplicate candidates, entity statistics, logs, and pipeline integration. (labels: data, ai, testing; commit: worktree)
- T-953. Implement the Enterprise Dataset Intelligence semantic scanner with configurable multilingual dictionary lookup, confidence evidence, unknown detection, semantic profiles, and caching. (labels: data, ai, testing; commit: worktree)
- T-952. Implement the Enterprise Dataset Intelligence universal structure scanner for CSV and Excel profiling, data-region detection, column typing, health reports, fingerprints, metadata, and scanner logs. (labels: data, ai, testing; commit: worktree)
- T-951. Implement the Enterprise Dataset Intelligence pipeline foundation with scanner registration, ordered execution, progress, structured logs, failure recovery, retry, resume, cancellation, and execution reports. (labels: data, ai, testing; commit: db514159)
- T-945. Add the Square POS retail integration foundation with encrypted read-only OAuth, normalized retail records, sync history, webhook intake, and Retail Integrations status actions. (labels: data, api, security, ui, testing; commit: worktree)
- T-911. Load dataset detail and analysis through shared user-scoped access, keep superadmin dataset access available, remove broken dataset navigation from analysis, and show forecast guidance for missing forecast inputs. (labels: data, reporting, ui; commit: worktree)

- T-780. Classify numeric, text, date, boolean, identifier, and mixed CSV columns from representative values without treating every unique value as an identifier. (labels: data, upload, testing; commit: worktree)
- T-437. Enhanced sales and marketing materials: added research data and mermaid charts where applicable. (labels: data, reports, search, sales; commit: 53deaed7)
- T-582. Merge duplicate upload implementations — made the server action `uploadCSV` in `src/app/actions/upload.ts` canonical, merged database retry logic and processRows types, and delegated the API route `/api/upload` to call it. (labels: api, data, upload, performance; commit: 72b947d6)
- T-587. Consolidate CSV parsing into one canonical module — replaced split-by-newline-split-by-comma manual parsers with robust PapaParse-backed `parseCSVString` calls across upload actions and handlers. (labels: data, upload; commit: 72b947d6)
- T-588. Consolidate currency/number cleaning into shared module — extracted currency symbols, date patterns, and cleanNumericValue into a canonical `src/lib/utils/number-parser.ts` and imported them back in cleaner and preview generator. (labels: data, workflow; commit: 72b947d6)
- T-469. Mapped current application data models and route ownership to future Payload CMS collection boundaries without starting a migration. (labels: api, data, todo, content; commit: 26fea2a6)
- T-418. Replace barrel re-export files with direct imports across all consuming modules. (labels: data, upload, reports; commit: 53deaed7)
- T-425. Add fire-and-forget suggestion refresh trigger after dataset upload. (labels: data, upload, search; commit: 53deaed7)
- T-426. Add full-text search across dataset row JSONB data in global search. (labels: data, search; commit: 53deaed7)
- T-390. Server action responses typed as a discriminated `Result<T, E>` union so every handler returns a consistent `{ success, data }` / `{ success: false, error }` shape. (labels: api, data; commit: 53deaed7)
- T-387. Upload route form-data parsing extracts into a dedicated `parseUploadForm` utility to reduce the 640-line route file. (labels: api, data, upload; commit: 53deaed7)
- T-366. `updatedAt` timestamps include on every write operation across all database update queries (verified already present). (labels: data, workflow; commit: 53deaed7)
- T-364. Barrel re-export files removed from `src/lib/` root after confirming zero imports reference them. (labels: data, upload, reports; commit: 53deaed7)
- T-361. Shared data aggregation and column detection functions extracted into `src/lib/data/queryEngine.ts` — `findColumn`, `normalizeCurrencyValue`, `formatCurrencyValue`, `formatPercentValue`, `aggregateData` — and used by both `chat/route.ts` and `query/route.ts`. (labels: api, data; commit: 53deaed7)
- T-231. Normalize repository text files with UTF-8 and LF rules. (labels: data, upload, docs; commit: 53deaed7)
- T-291. Service layer extraction created lib/services/datasetService.ts for dataset analysis orchestration. (labels: data; commit: 53deaed7)
- T-340. Add API endpoint for bulk dataset deletion. (labels: api, data; commit: 53deaed7)
- T-562. Upload and analysis hardened: file size check (50MB) and rate limit (10/min) on upload route, rate limit (30/min) on analyze route, improved dirty-CSV error messages. (labels: api, data, upload, performance; commit: eace3e2d)
- T-420. Add Neon WebSocket connection pooling to `src/lib/db/index.ts`. (labels: data, performance; commit: 53deaed7)

## Label: deployment

- T-810. Verify the Railway test deployment starts with the restored Next.js runtime build files and serves a ready health response. (labels: deployment, ci-build, monitoring; commit: b30cd54d)
- T-792. Restore required Next.js runtime build files during Railway packaging and startup so generated deployments boot successfully. (labels: deployment, ci-build, stability; commit: b30cd54d)
- T-778. Serve the beta build from the Railway test service with a ready database health response. (labels: deployment, ci-build; commit: b30cd54d)
- T-584. Use route groups to simplify middleware auth — restructured `src/app/` into `(public)` and `(auth)` route groups, moved the authenticated layout check to `(auth)/layout.tsx`, and simplified the middleware logic. (labels: deployment, auth, api, ui; commit: 72b947d6)
- T-583. Replace barrel proxy files with direct imports — updated callers in api routes and chat helper to import directly from queryEngine and queryIntentPrompt. (labels: deployment, ai, api, data; commit: 72b947d6)
- T-577. Fix Node.js version mismatch in generated Dockerfile — changed to node:26-alpine matching package.json engine requirements. (labels: deployment, ci-build, data, upload; commit: 72b947d6)
- T-580. Eliminate redundant `.next` copy in dist packaging — copy only server/Railway-specific files from `.next/standalone/.next` to `next-build` instead of copying the whole `.next` directory with static assets. (labels: deployment, ci-build, business, data; commit: 72b947d6)
- T-581. Merge redundant .env cleanup loops in create-dist.cjs — consolidated env cleanup into a single, efficient loop over all .env files and .npmrc. (labels: deployment, data, upload; commit: 72b947d6)
- T-525. Retired the dist-branch migration prompt into the current Railway and GitHub deployment guides. (labels: deployment, ai, docs, todo; commit: 3e8d4602)
- T-524. Created a practical Payload transformation prompt and migration task plan based on the current app routes, schema, billing, content, and deployment shape. (labels: deployment, billing, ai, api; commit: 3e8d4602)
- T-462. Railway health checks return liveness separately from database readiness, Railway auth uses the active request host by default, edge route guards avoid Node-only auth modules, production packaging starts from clean generated output, generated middleware manifests point to the bundled route guard entry, and generated Railway starts use a portable shell entrypoint. (labels: deployment, ci-build, auth, api; commit: b952d8c7)
- T-392. Deployment smoke checks fail when generated Railway output includes pnpm workspace metadata or omits required runtime bundle files. (labels: deployment, ci-build, data, upload; commit: 53deaed7)
- T-255. Generated deployment manifests include source commit, source branch, build timestamp, Node version, and healthcheck path. (labels: deployment, ci-build, workflow; commit: 53deaed7)
- T-438. Add Next.js middleware for centralized auth and route protection — guards dashboard pages, API routes (401 JSON), and superadmin pages; public routes pass through. (labels: deployment, auth, api, dashboard; commit: 53deaed7)
- T-440. Fix dashboard consistency issues: remove double AppPageHeader from settings/business layout, fix upload breadcrumbs to show `Dashboard > Upload` (not "Datasets"), add sub-page labels to settings breadcrumbs via SettingsHeader client component, add metadata titles to 8 server-component pages, add null guards to business/locations and business/tax pages, and add error handling to dataset rows query. remove from `.gitignore` on deployment branches, use `cp -a` to preserve relative pnpm symlinks. steps, generate `railpack.json` and minimal `package-lock.json` in dist output. (labels: deployment, ci-build, dashboard, ui; commit: 53deaed7)
- T-419. Deployment manifest generation already present in `create-dist.cjs`. (labels: deployment, workflow; commit: 53deaed7)
- T-434. Railway dist-test publishing omits pnpm and yarn lockfiles while keeping minimal npm detection metadata and guarding generated output before test deployment. (labels: deployment, ci-build, data, upload; commit: 53deaed7)
- T-432. AI instructions require AI-interaction docs updates after durable instruction changes and scope Railway test deploy reviews to beta and dist-test. (labels: deployment, ai, testing, docs; commit: 53deaed7)
- T-385. `updatedAt` timestamps use a Drizzle `onUpdate` trigger or middleware so all update queries set it automatically without manual inclusion. (labels: deployment, data; commit: 53deaed7)
- T-384. Health endpoint verifies database connectivity before returning a healthy status. (labels: deployment, api, data; commit: 53deaed7)
- T-347. Add GitHub pnpm cache and keep Railway dist install metadata. (labels: deployment, ci-build, data, performance; commit: 53deaed7)
- T-346. Fix generated dist pnpm build-script approvals for local and Railway installs. (labels: deployment, ci-build, workflow; commit: 53deaed7)
- T-325. Fix corepack pnpm for Railway build - use pnpm@11.5.0 version matching package.json engines. (labels: deployment, ci-build; commit: 53deaed7)
- T-206. Move document markup into the App Router shell, fail production builds on TypeScript errors, and render public FAQ highlighting through React instead of injected HTML. (labels: deployment, ci-build, api, faq; commit: 53deaed7)
- T-207. Fold completed dist deployment confirmations into the regular TODO queues after deployment succeeds. (labels: deployment, todo, workflow; commit: 53deaed7)
- T-244. Retire dist and audit TODO files into the regular next, done, future, and ignored queues. (labels: deployment, data, upload, todo; commit: 53deaed7)
- T-258. Deploy Railway from the `dist` branch with `/dist` as the root directory. (labels: deployment, workflow; commit: 53deaed7)
- T-260. Retire the older source-branch Railway deployment path from the active deploy target. (labels: deployment, todo, workflow; commit: 53deaed7)
- T-261. Confirm fresh generated `/dist` output on the dist branch after publishing succeeds. (labels: deployment, workflow; commit: 53deaed7)
- T-262. Limit dist branch publish scope to generated `/dist` output and `/server-config`. (labels: deployment, workflow; commit: 53deaed7)
- T-263. Document how retired audit and dist tasks moved into the regular queues. (labels: deployment, docs, todo, workflow; commit: 53deaed7)
- T-215. Split flowcharts into user-facing, production technical, and deployment charts. (labels: deployment, reports, workflow; commit: 53deaed7)
- T-220. Remove the Railway debug endpoint for homepage HTML. (labels: deployment, api, content; commit: 53deaed7)
- T-221. Move runtime target off the old Node.js baseline. (labels: deployment, ci-build; commit: 53deaed7)
- T-225. Move host-specific commands, settings, and troubleshooting notes into Railway and Vercel deployment guides. (labels: deployment, dashboard, docs; commit: 53deaed7)
- T-226. Refresh Corepack and use a Node-compatible pnpm release in Railway generated-output builds. (labels: deployment, ci-build; commit: 53deaed7)
- T-227. Avoid conflicting pnpm build-approval settings in generated runtime packages. (labels: deployment, ci-build, dashboard, workflow; commit: 53deaed7)
- T-228. Allow runtime installs for generated deployment packages without a committed lockfile. (labels: deployment, ci-build, data, upload; commit: 53deaed7)
- T-229. Include migration tooling required by pre-deploy schema steps in generated runtime packages. (labels: deployment, ci-build, data, workflow; commit: 53deaed7)
- T-230. Restore the Next.js build output when host snapshots omit dot-directories. (labels: deployment, ci-build, api; commit: 53deaed7)
- T-234. Keep the previous deployment commit visible in dist publish history while reducing workflow log output. (labels: deployment, ci-build, workflow; commit: 53deaed7)
- T-235. Keep dist deployment config under `/server-config` and run generated deployment output from `/dist`. (labels: deployment; commit: 53deaed7)
- T-236. Use a generated Nixpacks plan so Railway generated-output installs run through Corepack pnpm. (labels: deployment, ci-build, billing; commit: 53deaed7)
- T-237. Use Nixpacks with explicit Corepack pnpm activation for Railway runtime builds. (labels: deployment, ci-build; commit: 53deaed7)
- T-240. Run the production publish build during local pre-commit validation. (labels: deployment, ci-build, testing, workflow; commit: 53deaed7)
- T-242. Split generated production starts by local, Railway, and Vercel server targets. (labels: deployment, workflow; commit: 53deaed7)
- T-544. Review Sales registers after test deploy — I-001 closed (both endpoints verified 200), I-002 remains in progress (manual screenshots). (labels: deployment, api, sales, testing; commit: 3e8d4602)
- T-674. Disable Mock AI mode automatically in production runtime. (labels: deployment, local-ai, ai, workflow; commit: d8d24e66)
- T-238. Keep PDF export browser dependencies as explicit production dependencies. (labels: deployment, data, reports, workflow; commit: 53deaed7)
- T-243. Add operational storage, referral reward guards, production readiness checks, and CSV edge-case tests. (labels: deployment, data, upload, testing; commit: 53deaed7)
- T-586. Guard debug API routes with production 404 responses so dataset and request-header diagnostics stay development-only. (labels: deployment, api, data, workflow; commit: 72b947d6)
- T-292. Configuration centralization created lib/config/index.ts with Zod validation for runtime envs. (labels: deployment, testing; commit: 53deaed7)

## Label: docs

- T-278. Document long-running command and timeout handling patterns. (labels: performance, docs; commit: 53deaed7)
- T-216. Move TODO and future recommendation documents into `.TODO/`. (labels: docs, todo; commit: 53deaed7)
- T-217. Update documentation links after folder changes. (labels: docs; commit: 53deaed7)
- T-210. Move technical guides into developer documentation. (labels: docs; commit: 53deaed7)
- T-212. Move user-facing documentation into user guide folders. (labels: docs; commit: 53deaed7)
- T-213. Move project requirements into developer-facing documentation where appropriate. (labels: docs, workflow; commit: 53deaed7)

## Label: faq

- T-570. Help chat toggle enlarged on right side with wider input field for better usability. (labels: faq; commit: 56fce428)
- T-358. All bare `console.error` and `console.warn` calls across API routes and hooks replaced with gated `debugError`/`debugWarn` helpers. (labels: api, faq; commit: 53deaed7)
- T-601. Add an API route access matrix — created `docs/Developer_Guides/API_ROUTE_ACCESS_MATRIX.md` covering access classifications, expected helpers, ownership checks, rate limits, and audit tracking. (labels: api, faq, performance, docs; commit: 5b62cb31)

## Label: security

- T-1119. Resolve the blocking cross-spawn, DOMPurify, and ws advisories with patched dependency versions. (labels: security, ci-build; commit: worktree)

- T-1095. Enforce patched Zod and Happy DOM throughout the dependency graph, verify MCP schema validation and Lexical persistence, and pass the security audit without changing its allowlist. (labels: security, quality, testing; commit: worktree)

- T-1071. Upload and document ingestion verifies server-side what every file really is: one central validator checks the normalized filename, the full extension chain, magic bytes, and declared MIME before any parser runs, blocking double-extension HTML phishing files like `Payment Slip.pdf.html` on the standard, simple, Accountancy, Pre-bookkeeping, bank, receipt, PDF, ClevrSync, MCP, and dataset-file ingestion paths, with safe structured `UNSAFE_FILE_TYPE` and `FILE_TYPE_MISMATCH` errors, security rejection logging, and formula-injection-neutral CSV exports. (labels: security, upload, data, testing; commit: worktree)
- T-1056. Patch the blocking dependency advisories for Next.js, Sharp, js-yaml, and Hono without changing application behavior or approved residual allowlist entries. (labels: security, ci-build, testing; commit: worktree)
- T-1049. Dependency security remediation keeps CI audit enforcement active while patched transitive packages resolve to available safe versions and temporary residual entries document only advisories without compatible stable fixes. (labels: security, ci-build, testing; commit: worktree)
- T-1028. Next.js uses the patched 16.2 release that removes confirmed framework advisories while app routing, proxy security headers, authentication, uploads, reports, billing checkout, and the production-disabled Public AI route keep their existing behavior. (labels: security, deployment, testing; commit: f67ce2f3)
- T-1024. Chat, analysis, SQL, and email-verification diagnostics log safe metadata instead of complete user messages, dataset rows, SQL result data, verification codes, or authentication secrets. (labels: security, ai, auth, testing; commit: 60aaeb7d)
- T-602. Restrict local AI install and agent runtime install routes to development mode or explicit super-admin operations on shared deployments. (labels: security, local-ai, auth, api; commit: worktree)
- T-603. Validate authentication, Stripe signing, and MCP service secrets from current server-only environment variables at startup without old compatibility aliases or hardcoded fallback tokens. (labels: security, auth, payment, mcp; commit: worktree)

## Label: local-ai

- T-667. Add development-only Mock AI mode for local chat and analysis responses without external AI provider calls. (labels: local-ai, ai, api, data; commit: d8d24e66)
- T-668. Add Mock AI environment configuration for enabling local mode and setting response delay. (labels: local-ai, ai, api; commit: d8d24e66)
- T-670. Route local Mock AI responses through the active chat, streaming, and analysis AI paths. (labels: local-ai, ai, api, data; commit: d8d24e66)
- T-671. Add configurable Mock AI response delay for local UI state testing. (labels: local-ai, ai, api, ui; commit: d8d24e66)
- T-433. AI interaction docs separate user guidance, AI-agent guidance, prompt collection, and bookkeeping user/developer guides. (labels: local-ai, ai, business, docs; commit: 53deaed7)

## Label: mcp

- T-533. MCP tool `getProfitMarginTrend` added: combines profit margin calculation with growth trend direction in handlers.ts, tools.ts, server.ts, integration.ts. (labels: mcp, ai, data, workflow; commit: 3e8d4602)
- T-532. MCP resource `revenue-by-region` added with ranked rows and share percentages (already existed as `getTopRegions` in resources.ts). (labels: mcp, ai, data, workflow; commit: 3e8d4602)
- T-531. MCP tool `getCostBreakdown` added: extracts cost categories from precomputed metrics with percentage shares in handlers.ts, tools.ts, server.ts, integration.ts. (labels: mcp, ai, data, workflow; commit: 3e8d4602)
- T-530. MCP tool `compareDatasets` added: async DB handler fetches precomputed metrics for two datasets and returns comparison in handlers.ts, server.ts, tools.ts, integration.ts. (labels: mcp, ai, data, workflow; commit: 3e8d4602)
- T-529. MCP resource `top-products` added: ranked products by revenue/profit with percentage share in resources.ts, tools.ts, server.ts, integration.ts. (labels: mcp, ai, workflow; commit: 3e8d4602)
- T-528. MCP tool `getDatasetSchema` added: returns column mapping and inferred types from precomputed metrics (handler already existed in handlers.ts, wired in tools.ts, server.ts). (labels: mcp, ai, data, workflow; commit: 3e8d4602)
- T-430. Add dedicated `/api/mcp/` endpoint stub for future MCP tool execution. (labels: mcp, ai, api, todo; commit: 53deaed7)
- T-431. Add cross-dataset comparison MCP tool with tool registry. (labels: mcp, ai, data; commit: 53deaed7)

## Label: notice

- T-338. Fix progress system - single line display, page-based steps instead of field-based, activity integration. (labels: notice, workflow; commit: 53deaed7)

## Label: payment

- T-1118. Attach Endorsely referrals to subscription Checkout Sessions when the shared site cookie contains a valid referral ID. (labels: payment, billing; commit: worktree)
- T-205. Open the dashboard directly to datasets, route Hybrid AI and subscription changes through checkout review, include Business and super-admin paid download access, and use filtered expandable dashboard FAQ answers. (labels: payment, billing, local-ai, ai; commit: 53deaed7)
- T-552. Business Mentoring public landing page at `/mentoring` with value proposition, session types, how-it-works cards, and sign-up CTA. (labels: payment, auth, ui, business; commit: eace3e2d)
- T-565. FAQ filtering already correctly restricts super-admin sections (Payments and subscriptions, Key pages) to super-admin users only in help-chatbox.tsx. (labels: payment, billing, api, faq; commit: cd82dd9a)
- T-441. Consolidated 5 duplicate metric display components (ProfileMetric, ContextItem, FinancialItem, TaxItem, ReportMetric) into shared StatCard component. (labels: payment, ui, business, data; commit: 53deaed7)
- T-423. Add Stripe webhook event replay endpoint and admin panel component. (labels: payment, api, dashboard; commit: 53deaed7)
- T-416. Accountancy overview shows bookkeeping cards, a bookkeeping queue, monthly close readiness, and direct accounting action links. (labels: payment, dashboard, ui, business; commit: 53deaed7)
- T-407. Font sizes reduced across the board in `tailwind.config.ts`: page-title 24→22, card-title 15→14, small-title 13→12, body 13→12, meta 11→10.5. (labels: payment, ui; commit: 53deaed7)
- T-341. Fix Stripe checkout and webhook subscription activation. (labels: payment, billing, api; commit: 53deaed7)
- T-323. Fix Stripe integration message in billing page. (labels: payment, billing; commit: 53deaed7)
- T-232. Require super-admin access for payment provider settings and super-admin dashboard pages opened from direct URLs. (labels: payment, ai, dashboard, workflow; commit: 53deaed7)
- T-496. AI error transparency in UI — error messages show clear explanation and suggested next steps in a styled error card. (labels: payment, billing, ai, ui; commit: 545be481)

## Label: reports

- T-1080. Profitability analysis resolves differently structured revenue and expense CSV/Excel files through one universal schema resolver and canonical normalized record model: explicit final amount columns win before quantity-times-unit-price/cost derivation, gross-minus-discount derivation runs only on supported relationships, category/date/region/center columns never classify as amounts, ambiguous amount columns withhold totals with warnings, mixed currencies never silently combine, fixture 04 pins Revenue 86,312.00 / Expenses 34,633.20 / Profit 51,678.80 / Margin 59.87%, and parity holds from parser to resolver to normalized records to persisted payload to report. (labels: reports, data, upload, testing; commit: worktree)
- T-1007. Dashboard analytics enter a no-data state when every uploaded dataset is deleted, so current scores, recommendations, trends, reports, and daily briefs never use stale dataset evidence. (labels: dashboard, data, reports, testing; commit: worktree)
- T-1006. Executive BI reports keep missing financial fields unavailable, derive profit metrics only from explicit or complete inputs, and produce dataset-grounded recommendations. (labels: reports, data, testing; commit: worktree)
- T-1005. Report generation records AI cost telemetry against the current database schema and returns customer-safe errors when non-critical telemetry logging fails. (labels: reports, billing, logging, testing; commit: worktree)
- T-290. Service layer extraction created lib/services/reportService.ts for report generation orchestration. (labels: reports; commit: 53deaed7)
- T-211. Move flowcharts into developer guide folders. (labels: reports, docs, workflow; commit: 53deaed7)
- T-223. Create the original system flowchart. (labels: reports, workflow; commit: 53deaed7)

## Label: search

- T-424. Store suggestions per-user instead of global key, with userId filter. (labels: search; commit: 53deaed7)

## Label: security

- T-595. Add MCP rate limiting and audit logging for tool listing, resource reads, and tool invocation while keeping logs free of raw dataset content. (labels: security, mcp, ai, data; commit: 411e4d14)
- T-596. Add MCP service-token and admin-token access only for approved internal clients, with ownership checks, role-based tool allowlists, and AI trace guidance updates. (labels: security, auth, mcp, ai; commit: 411e4d14)
- T-597. Add CSP nonce support to Next.js headers — generated cryptographically random nonces in `middleware.ts` and set dynamic CSP headers, removing the static duplicate CSP from `next.config.mjs`. (labels: security, deployment; commit: 5b62cb31)
- T-599. Audit public API route exposure — added a secure `validateAPIKey` and permission checks to `src/app/api/public/ai/route.ts` to ensure it fails closed on unauthorized access and returns safe data only. (labels: security, ci-build, auth, ai; commit: 5b62cb31)
- T-569. Login page password improvements: forgot password link under inputs for shorter tab flow, password strength indicator showing length/upper/numbers/special requirements. (labels: security, auth, docs, workflow; commit: 56fce428)
- T-574. Login changed from external labels to inner labels (placeholder + aria-label) for shorter tab flow; password validation upgraded to detailed criteria checklist with per-rule checkmarks; split show/hide toggle into independent sign-in/sign-up states. (labels: security, auth, accessibility, testing; commit: 56fce428)
- T-127. Checkout success verification uses a signed, time-limited server token for payment redirects. (labels: security, payment, billing; commit: 53deaed7)
- T-488. Local Railway CLI commands and token-safe login guidance support project deployment operations. (labels: security, deployment, auth, workflow; commit: 26fea2a6)
- T-422. Replace checkout URL session ID proof with server-issued one-time checkout token. (labels: security, payment, billing, auth; commit: 53deaed7)
- T-362. `Content-Security-Policy` header added to the security headers in `next.config.mjs`. (labels: security, content; commit: 53deaed7)
- T-259. Keep Railway runtime secrets in Railway environment variables. (labels: security, deployment, accessibility; commit: 53deaed7)
- T-557. Fix social login and sign-up interconnection — when a user exists via OAuth, the signup form detects it and offers to link a password instead of creating duplicate accounts. (labels: security, auth; commit: eace3e2d)
- T-592. Document lockfile handling in create-dist.cjs — added clarifying comment that pnpm-lock.yaml is removed from dist output because Railway Dockerfile uses npm install with precompiled standalone bundle, while .aiignore keeps lockfiles from AI context for token optimization. (labels: security, deployment, ci-build, ai; commit: dcf5a927)

## Label: testing

- T-1037. Keep SaaS Executive Report final-summary missing-data messaging limited to SaaS-specific capability gaps without requesting generic profitability fields. (labels: reports, data, testing; commit: worktree)
- T-208. Convert project audit work into regular TODO tasks plus auditor and testing guide documents. (labels: testing, docs, todo, workflow; commit: 53deaed7)
- T-214. Replace troubleshooting guidance with a developer testing guide. (labels: testing, docs; commit: 53deaed7)

## Label: todo

- T-209. Use `T-` task numbers and `todo-next.md` as the only active queue. (labels: todo, workflow; commit: 53deaed7)
- T-710. TODO management and AI memory collection guidance use one label, wording, and post-interaction capture rule across agent docs and prompt files. (labels: ai, docs, todo; commit: worktree)

## Label: dashboard

- T-722. Resolve dashboard-ui-refactor audit plan — delete plan file, distribute content to dashboard-ui.md, AGENTS.md, DEVELOPER_GUIDE.md, todo-future.md. (labels: dashboard, ui, docs; commit: worktree)

## Label: upload

- T-971. Pre-bookkeeping review turns categorized ledgers into an AI-assisted bookkeeping workflow with editable suggestions, learning rules, audit events, and reviewed-only exports. (labels: upload, ai, data, testing; commit: worktree)
- T-970. Pre-bookkeeping uploads categorize transactions, show ready-for-review summaries, and keep retry reuse from creating duplicate datasets. (labels: upload, data, testing; commit: worktree)
- T-969. Accountancy Excel uploads inspect every worksheet, select generic tabular data, support merged title rows, and return detailed invalid-sheet reasons. (labels: upload, data, testing; commit: worktree)

## Label: ui

- T-983. Polish AI Governance spacing, status hierarchy, readiness visualization, control matrix balance, compact metrics, and sidebar density. (labels: ui, ai, accessibility; commit: worktree)
- T-982. Redesign AI Governance with compact status badges, segmented navigation, readiness controls, report cards, useful empty states, and a grouped AI sidebar section. (labels: ui, ai, accessibility; commit: worktree)
- Add reduced motion accessibility toggle in theme switcher with `.reduced-motion` CSS override. (labels: ui, accessibility; commit: worktree)
- Add TOCs to MCP documentation files for improved navigation. (labels: ui, docs; commit: worktree)

## Label: ai

- T-1040. Dataset AI retail and inventory suggested questions return deterministic answers or missing-evidence responses without provider routing. (labels: ai, data, testing; commit: worktree)
- T-890. Add a Bring Your Own AI provider connector with encrypted OpenAI-compatible provider storage, connection testing, Account settings controls, and analysis fallback routing. (labels: ai, ui, security, api; commit: worktree)
- T-723. Enhance local AI and mock AI documentation with router priority, mock guard logic, endpoint coverage, and local bridge details. (labels: ai, docs; commit: worktree)
- T-724. Extend sales planning with stage gate reviews, product focus quality criteria, sales tolerances, and lessons integration. (labels: sales, docs; commit: worktree)
- T-732. Fix accountancy reporting page naming — rename misleading `totalRevenue` variable to `totalRows`. (labels: dashboard, reports; commit: worktree)
- T-733. Fix search popup inconsistencies — "FAQ" label, localStorage key naming, double-fetch on form submit. (labels: ui, search; commit: worktree)
- T-734. Fix onboarding button indentation and auto-open re-open logic — allow re-opening when completion drops below threshold. (labels: ui, dashboard; commit: worktree)
- T-735. Add FAQ link to desktop public header nav — mobile had it, desktop was missing. (labels: ui, faq; commit: worktree)
- T-736. Review business profile naming — business and company used interchangeably, "organization" term absent. (labels: business, dashboard; commit: worktree)
- T-302. FAQ items open by default with open/close all buttons in header. (labels: ui, faq; commit: 53deaed7)
- T-303. FAQ page includes open/close all buttons. (labels: ui, faq; commit: 53deaed7)
- T-427. Add type-ahead search suggest endpoint with result-type filter buttons. (labels: api, ui, search; commit: 53deaed7)
- T-571. Fix theme switcher panel: separate light/dark/system theme selection from high contrast and larger text accessibility options that apply on top of selected theme. (labels: ui, accessibility; commit: 56fce428)
- T-573. All chat input areas enlarged (h-12 floating, h-14 full-page) with proportionally sized send buttons and icons on right. (labels: ui, workflow; commit: 56fce428)
- T-536. Search popup recent history saves last 5 searches to localStorage with save/load/clear methods. (labels: ui, search; commit: 3e8d4602)
- T-535. Search popup type filter added: `searchSuggest()` queries datasets and reports from DB with optional type param; `/api/search/suggest` route accepts type query param. (labels: api, ui, data, reports; commit: 3e8d4602)
- T-443. Extracted shared LoadingScreen component — replaced 7 duplicate loading pages with a single reusable component. (labels: ui; commit: 53deaed7)
- T-389. Popover dropdown shadow and z-index values align with the shared `Modal` backdrop layer to prevent overlay gaps. (labels: ui, workflow; commit: 53deaed7)
- T-388. Client-side data fetching wraps in a shared `useApi` hook that handles loading, error, and abort-controller cleanup for every page. (labels: ui, data; commit: 53deaed7)
- T-414. Orphaned duplicate `src/assets/images/icon.svg` removed (asset duplication fix). (labels: ui, business; commit: 53deaed7)
- T-406. Theme toggle already provides multi-theme switcher (light/dark/system/high-contrast/larger-text) with accessibility icons. (labels: ui, accessibility, workflow; commit: 53deaed7)
- T-405. Search popup enhanced with debounced auto-search as the user types and fixed body overflow save/restore. (labels: api, ui, search, workflow; commit: 53deaed7)
- T-413. Project favicon resolves from the app route and broken duplicate favicon assets are removed. (labels: api, ui, business, workflow; commit: 53deaed7)
- T-412. Every page already passes a page-specific `icon` prop to `AppPageHeader` — no changes needed. (labels: ui, workflow; commit: 53deaed7)
- T-327. Search popup fixed - added submit button, proper width, non-blocking modal. (labels: ui, search, workflow; commit: 53deaed7)
- T-310. Cookie consent bar added with accept button. (labels: ui; commit: 53deaed7)

## Label: ai

- T-773. Add MCP FAQ query tool with category filtering and keyword search, wired through tools.ts, handlers.ts, server.ts, integration.ts. (labels: ai, mcp, faq; commit: 6ccd0b84)
- T-774. Add Railway CLI usage guidance for AI agents across AGENTS.md, ai-agent-guide.md, railway-deploy-review.md, and RAILWAY_DEPLOYMENT.md. (labels: ai, docs; commit: b9ccda2b)
- T-775. Update consolidated-interactions-log.md with MCP FAQ tool and Railway CLI workflow interaction. (labels: ai, docs; commit: b2409b83)
- T-749. Add tool scope declarations and convert static tool array to registry pattern with registerTool() and getRegisteredTools(). (labels: mcp, api, ai; commit: worktree)
- T-795. Expose full JSON Schema per tool via MCP discovery endpoint and add CORS headers for subdomain access. (labels: mcp, api, ai; commit: worktree)
- T-796. Create mcp_tokens DB table with scoped permissions and replace env-var-only auth with DB-backed token validation. (labels: mcp, auth, security; commit: worktree)
- T-797. Create mcp_audit_logs DB table, persist audit logs instead of console, add per-token rate limiting with DB storage, and add usage stats endpoint. (labels: mcp, monitoring, security; commit: worktree)
- T-804. Register Faqs Payload collection in payload.config.ts and consolidate CMS content types under /src/lib/cms/collections. (labels: deployment, content, workflow; commit: worktree)
- T-805. Add field validation rules (required, format, min/max, unique) to all Payload collection fields with user-friendly error messages. (labels: deployment, content, workflow; commit: worktree)
- T-806. Fix Payload admin logout redirect and session expiration by configuring Payload routes and session TTL correctly. (labels: deployment, auth, ui; commit: worktree)

## Label: workflow

- T-996. Implement production-grade one-time credit top-up payment reconciliation for Stripe and Square: webhook verification, server-side package config, CreditTopUp table with DB-level uniqueness, reconciliation engine, and UI history. (labels: billing, payment, security, api; commit: worktree)
- T-218. Add Mermaid editor guidance for project diagrams. (labels: workflow; commit: 53deaed7)
- T-442. Extracted shared ErrorScreen component — replaced 7 duplicate error pages with a single reusable component. (labels: workflow; commit: 53deaed7)
- T-305. Sign out redirect fixed to use relative URL. (labels: workflow; commit: 53deaed7)
## Label: referral

- T-1060. Make the Referral Center production-safe: remove user-accessible Record signup/Record paid mutation endpoints, automate click tracking and signup attribution from the referral link visit, confirm signups server-side after email verification, grant idempotent 5-credit signup rewards and Stripe-verified 25-credit paid rewards through the central credit engine, derive Clicks/Signups/Paid Users/Credits Earned from canonical records, and add a superadmin-authorized referral correction API with full audit. (labels: billing, payment, security, api; commit: worktree)

## Label: business

- T-1063. Fix Risk Intelligence dataset semantics so investor portfolio datasets classify through the authoritative business semantic profile and score only portfolio concentration and runway evidence, gate every risk rule on semantic dataset type plus confirmed column concepts plus computable metrics, report unsupported rules as not applicable with reasons, derive revenue trends only from validated revenue-or-sales series with a reporting-period dimension, and unify date validation across data cleaning, business semantics, and the risk engine through one canonical date parser. (labels: business, ai; commit: worktree)
- T-1064. Fix the Risk Intelligence production RangeError so workspace listing and initial dataset determination format dataset metadata timestamps through canonical validation instead of calling Date.toISOString on invalid Date values, return null timestamps for invalid or missing metadata while keeping the dataset selectable, harden the page last-calculated rendering with canonical validation, and pin invariant tests that forbid toISOString execution on Invalid Dates across the whole Risk Intelligence path. (labels: business, ai; commit: worktree)

## Label: data

- T-1083. Make ClevrSync Google Sheets Retail datasets first-class Risk Intelligence datasets: exclude Risk candidates only through owner access, deleted/archived status, and canonical semantic capability, remove the user-authored name-word gate (`test`, `seed`, `demo`, `sample`, `fixture`, `codex`) that hid the production "UseClevr ClevrSync Retail Test 500 – Retail Sales 2026" dataset from the selector and returned 404 on calculation, keep the internal provider-path and dashboard-check marker hiding, and pin the parity regression through the exact ClevrSync persistence representation (dataset.data + datasetRows + stored `standard` type + source `google_sheets` + uploadSource `clevrsync`) against an equivalent uploaded Retail dataset with owner isolation, no-fallback, stale/deleted/ineligibility, and multi-dataset explicit-selection behavior. (labels: data, business, testing; commit: worktree)
- T-1081. Consolidate the semantic profiling primitives into one shared raw-table intelligence layer and fix the universal Profitability resolver: verify the alternative structure (gross `sales_value`/`spend_value` line values with embedded `discount_value`/`tax_value` components and compound `cost_type` category header) produces 72,450.00 / 28,975.50 / 43,474.50 / 60.01% through row-proven reconciled component identities, keep the controlled fixture 04 at 86,312.00 / 34,633.20 / 51,678.80 / 59.87% with no subtraction when the identity is unproven, recognize `cost_type` generically through shape-aware dimension rules and a value-shape category fallback, fix camelCase header tokenization, withhold totals on mixed currencies, and add the M1-M5 invariance matrix (reordered/irrelevant columns, renames, camelCase, European decimals, Excel dates, unknown headers, unproven identity, mixed currency) plus permanent alternative-structure golden CSVs. (labels: data, reports, upload, testing; commit: worktree)
- T-1082. Ready the Universal AI Analyst suggested-questions capability engine for canonical Profitability datasets: derive suggested questions only from recorded capabilities on the active dataset (canonical Profitability totals, expense categories, revenue composition, monthly periods, and metric provenance), answer zero-row Profitability analyses from stored metrics instead of the empty-dataset refusal, withhold unavailable metrics while a deterministic why-unavailable question explains them, recompute suggestions for the active dataset with owner-scoped isolation, and pin Profitability, revenue-only, retail, switching, refresh, and empty-state regressions. (labels: ai, data, ui, testing; commit: worktree)
- T-1072. Add OneDrive and SharePoint ClevrSync connectors on one shared Microsoft OAuth + Microsoft Graph infrastructure: implement Microsoft token vault reuse through the central ClevrSync vault, HMAC state with nonce replay protection, incremental consent where SharePoint site scopes are added only on SharePoint connect, least-privilege delegated read-only Graph scopes, OneDrive workbook discovery, SharePoint site/library/workbook discovery, shared worksheet discovery, canonical worksheet preview without credits, Connect & Analyze through the central 10-credit upload+analysis operation, Sync now that re-fetches the persisted site/library/workbook/worksheet identity and refreshes the linked dataset without new charges, Graph throttling with bounded Retry-After-aware retries, onedrive/sharepoint dataset source provenance, Data Connections cards and panels showing all three connectors as Available, Usy product knowledge for all three connectors, and regression suites for OAuth state, discovery, credits, and isolation. (labels: data, api, auth, billing, ui, security; commit: worktree)
  Superseded the same day by T-1073: the Microsoft ClevrSync integration was removed completely.

## Label: retail

- T-1079. Remove contextless generic dataset insights from the Retail AI Insights Summary: add the deterministic Retail enrichment guard that validates every AI explanation and recommendation line against the snapshot findings (generic ranking language, raw identifiers without product names, unexplained numbers, count conflicts, dead/slow denials, trend claims, and ungrounded metric claims are rejected), keep the snapshot headline and findings authoritative with deterministic fallbacks on rejection, derive the summary top-profit sentence and the finding-dependent recommendation (reorder alerts plus dead/slow stock) from the snapshot with true uncapped alert/dead/slow counts carried as structured fields, send the enrichment payload true counts, row count, top sellers, and reference date, and pin the 03_retail_mixed_structure_test.xlsx golden fixture (213 rows, 16 columns, 15 products via SKU identity, 39 product/location items, 1 reorder alert, 1 dead + 4 slow, top profit Wireless Charger at AMS-C 267.20) with cross-fixture regressions asserting "dominates the category", "leads with", and "Analyze what drives" can never become the Retail summary or recommendation on fixtures 01/02/03. (labels: retail, ai; commit: worktree)
- T-1078. Complete the retail hardening audit: resolve canonical product identity by stable product ID (Square variant ID included) first, then SKU, then normalized name, key inventory on product identity plus location identity with store/location IDs preferred, stop column detection from reading reorder-point columns as order IDs, count distinct orders and customers, keep top-profit rankings at the product/location grain with deterministic tie-breaks, classify dead stock (no movement, 60+ days) separately from slow movers (30-59 days), report insufficient-data states when stock or movement evidence is missing, align dataset summaries and the retail question engine with the same reorder-point and dead-stock rules, route the upload flow through the one canonical dataset snapshot builder, pass deterministic retail findings to AI enrichment with a no-recalculation prompt block, and pin the 01_local_retail.xlsx golden results (180 rows, 35 products, 105 product/location items, 1,216 units, 79,800 revenue, 48,100 cost, 31,700 profit, 6,341 latest-snapshot stock, 11 reorder alerts, 0 dead stock) with adversarial identity, snapshot, boundary, and isolation regressions. (labels: retail, data, ai; commit: worktree)
- T-1075. Connect Square live data to the existing Retail analytics dashboard through one normalized retail analytics model: add a Retail data source selector over uploaded retail datasets and connected Square connections with URL-persisted owner-validated selection, serve Square analytics from synchronized UseClevr records with server-side order aggregation and tenant-scoped resolution, render Square catalog/inventory/sync context with source-aware empty states and no-sales explanations instead of fabricated revenue, profit, or reorder thresholds, refresh Retail analytics after manual Square sync, keep the CSV/Excel upload flow on the same shared record engine unchanged, route Usy retail questions to the selected connected source deterministically without dataset fallback, and add the retail-source-analytics regression suite. (labels: retail, data, ui, ai, security; commit: worktree)

## Label: billing

- T-1077. Fix the Business Monthly Stripe checkout amount mismatch for UK, US, and Canada by matching `approvedBusinessAmountByMarket` to the live Stripe Prices (UK 40950 → 36000 £360/month, US 47250 → 48500 $485/month, CA 57750 → 68000 CA$680/month, EU unchanged 42000 €420/month), add mocked Business Monthly validation regressions accepting the exact live amounts and rejecting the retired amounts with `invalid_business_price_mapping` and the exact production message, and update the canonical display, requirements, and changelog records. (labels: billing, payment; commit: worktree)

## Label: ui

- T-1084. Give the topbar search trigger the same subtle, stationary hover styling as the other topbar icons: render the trigger as a plain topbar icon button with the shared `hover:bg-muted/50 hover:text-foreground transition-colors` treatment so the shared Button ghost variant no longer applies its hover lift, stronger background tint, and cyan focus ring to the search trigger, keeping the search modal, ⌘K shortcut, focus restoration, aria labeling, and keyboard focus outline unchanged. (labels: ui, accessibility; commit: worktree)

## Label: billing

- T-1085. Implement the subscription downgrade with permanent data retention and the one-time historical data unlock: downgrade cancelled Pro and Business accounts to Free through the existing Stripe lifecycle without deleting or restructuring customer data, keep `lastPaidSubscriptionTier` and `subscriptionEndedAt` on the profile so the server resolves the per-tier unlock price ($29 pro / $149 business one-time, USD), place historical datasets created before the subscription end into a locked read-only state across the dataset access chokepoints and identity APIs, grant the permanent unlock only from the signature-verified `checkout.session.completed` webhook with idempotent PaymentIntent attribution and cross-account protection, restore full access on resubscription, preserve a purchased unlock through later cancel/resubscribe cycles, communicate "Your subscription has ended. Your existing data is safe." with reactivate and one-time unlock actions in the subscription and dataset surfaces, add the idempotent `0036_historical_data_unlock.sql` migration with predeploy registration and 33 behavioral/source regression tests in `test:historical-unlock`, verification of typecheck/build/full test battery, Stripe dashboard price creation and env configuration left as manual operator steps, and not commit or push. (labels: billing, payment, data, deployment, testing; commit: worktree)
