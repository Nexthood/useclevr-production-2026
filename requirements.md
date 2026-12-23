# Requirements — UseClevr

This file states the current product requirements in direct, present-state language.

Text rules for this file:

- Name the current actor, current behavior, and current outcome directly.
- Use required-action wording when the requirement defines a rule or boundary.
- Avoid vague phrases that hide the actor or the required action.
- Avoid past-state comparison unless it prevents a concrete risk.

## Runtime reliability

- Dashboard route loading screens render their icons without serializing component functions into browser props.
- Database pools handle idle connection errors without exposing connection details or terminating the process; failed active queries propagate without automatic write retries.

## Global Partner Program

- Usy explains Work With Us and Reseller & Enterprise in the detected language and opens the public partner application with the requested program preselected. General partner program questions show both programs and both application buttons.

- Native partner signing requires an expiring single-use invitation, one-time email verification, complete immutable agreement review, explicit versioned electronic-signature consent, the approved signer's typed legal name and an affirmative action; the authorized company signer completes an independent email-verified countersignature after the partner.
- Native signing records UTC action/verification times, exact document and snapshot hashes, signer references and privacy-limited security context in append-only Ed25519-attested receipts; the company receipt binds the partner receipt and a signed manifest binds the source PDF, final PDF and both receipts.
- Native execution retains source pages, adds an evidence certificate, privately archives encrypted source/final PDFs and evidence, and emails both parties the final PDF and manifest; it grants no qualified-signature claim, commercial activation, commissions or payouts. Dropbox Sign remains supported.

- Contract sending validates local provider credentials and decrypts the source PDF before recording an external send attempt; local configuration failures leave the agreement retryable without consuming the live-send budget, while unknown external creation outcomes require provider reconciliation.

- Approved, verified and onboarded partners supply legal identity, authority and electronic-record consent; superadmins review identity before agreement preparation.
- After a successful legal identity submission, the portal confirms receipt and returns the partner to the agreement status when they select Done. The status shows pending review and the availability of a signing invitation as the agreement progresses.
- Contract management uses separate versioned Independent Sales Partner and Authorized Reseller drafts with owner-approved commercial schedules. Qualified legal review and explicit owner approval gate every production template, schedule and provider configuration.
- The approved native or Dropbox signing workflow requests the partner signature before an authorized Atlas Mega Ventures LLC countersignature; verified completion privately archives the signed PDF and audit evidence, then sends confirmation copies.
- Contract, application and activation states remain separate. All new commercial activation requires a fully executed production agreement and an explicit audited administrator decision. Mock/test signatures never authorize activation; existing active accounts remain operational.
- Private agreement access enforces applicant ownership or superadmin authorization, encrypted storage, immutable evidence, authenticated replay-safe callbacks and bounded idempotent delivery retries. Contract automation creates no commissions, payouts or financial-policy changes.

- Visitors submit sales, referral, reseller and enterprise applications at `/partners/apply` without a customer account, subscription or payment; the form collects essential contact, company, country, category, description and privacy consent, with an optional website.
- After a successful Work With Us or Reseller application, the confirmation explains how the applicant will hear back and returns them to the corresponding program overview when they select Done.
- Superadmins review company applications through Pending, Under Review, Approved and Rejected decisions. Application approval leaves commercial tools inactive until a reviewed agreement and explicit onboarding evidence authorize activation.
- Submitted company evidence remains immutable; separate commercial review decisions and onboarding evidence use existing administrator authorization and audit controls.

- Partner activity uses authoritative subscription state even when the billing webhook payload omits legacy period fields.

- Approved applicants verify invitation email ownership with a single-use, expiring email code and receive an application-scoped agreement session; customer and superadmin sessions do not select the invited identity.
- The server persists one open application per normalized email with audit history and transactional email delivery records; superadmins review, approve, reject, add internal notes and renew invitations with audited reasons.
- Superadmins can confirm deletion of a pending or rejected registration with a predefined reason when it has no linked account, onboarding or contract records. The server removes the registration and its application-only history in one transaction, records an append-only administrative audit event, and leaves the email available for a new application through the normal submission flow.
- Superadmins can check deletion eligibility beside View and confirm removal of a never-activated Pending or Rejected commercial partner account with a predefined reason. One transaction removes eligible linked applications, revokes their unused invitations and incomplete onboarding access, preserves the shared UseClevr login and audit history, and releases the registration email for reuse. The dialog gives a specific reason when separate applications or protected records prevent deletion.
- Pending and rejected applicants see their decision state; approved partners access their own referral tools and financial history. Rejected applications cannot reactivate; suspension and termination restrict new referrals.
- The owner authorizes publication, production migrations and activation separately from local implementation; coordinated release acceptance requires both hosted domains and the full payment-to-settlement journey.

- Signed-in partners view their own commercial referral link, partner status, active paying customers, rolling collected net revenue, level progress, commissions, adjustments, and recorded settlements.
- The application assigns one stable referral code to each account and locks each verified referred account to one attribution; commercial attribution grants no customer referral credit rewards.
- Only verified collected subscription payments earn commissions during the configured twelve-month eligibility window. Failed payments, out-of-band payments, self-purchases, and unsupported collection shapes do not create commissions.
- The signed agreement identifies the financial policy; optional owner-approved contract rates appear in its PDF and govern commissions. The default policy sets Bronze and Silver to 15% and Gold, Platinum, and Diamond to 20%. Silver requires 25 active paying customers, Gold requires 100, Platinum requires $100,000 rolling twelve-month collected net revenue, and Diamond requires $300,000; revenue levels take precedence.
- Store each earned commission with its executed agreement, payment, configuration version, level, currency, and rate. Apply refunds and chargebacks proportionally to the original earned amount without duplicating losses; preserve settlement history.
- Keep currency balances separate. Require an evidenced exact exchange rate for non-USD revenue used in level calculations; hold missing or unsupported evidence for review.
- Superadmins register and approve partners, assign countries and markets, record agreements, review related parties, configure policies, approve commissions, retry held events, export financial statements, and record completed manual settlements with mandatory audit reasons.
- Keep the program disabled by default. Start twelve-month eligibility at the first successful payment, hold suspended accrual, stop terminated accrual, exclude related-party purchases, apply 30 continuous days of downgrade grace, wait 30 days before approval, require USD 50 or EUR 50 per settlement, and offset post-payout refunds against later earnings in the same currency. Other currencies require an explicit minimum. Recording a settlement does not transfer money.
- Superadmins review held historical payments against the signed terms effective when revenue is received; administrative review cannot create entitlement without an effective executed agreement. Eligible recovery creates a pending commission requiring separate approval and settlement.
- Termination records an immutable effective date and payout hold. Superadmins release the hold with evidence to settle eligible pre-termination earnings; suspended partners, fraud holds, unresolved disputes, and post-termination earnings cannot bypass settlement controls.
- Configuration changes append prospective versions with the approved program terms; historical unresolved policies require explicit payment review and earned snapshots remain immutable. Candidate changes within a continuous qualification shortfall do not restart downgrade grace.
- Enforce account ownership, superadmin authorization, write-origin checks, financial idempotency, append-only financial evidence, and immutable earned rates in the application and database.

## AI Governance

- Usy explains Agent Trust Passport in all eight supported languages and links guests and signed-in users to AI Governance → Transparency through an authenticated navigation action; Usy does not read or edit passport records.
- Usy routes Passport names and ownership synonyms in EN, DE, NL, FR, ES, HU, RO, and SV to deterministic product knowledge; bare AI-agent and human-identity vocabulary does not initiate human contact. Explicit contact requests and active contact drafts retain the contact workflow; Passport errors receive technical guidance.
- Usy explains account-persistent analyst identity, business accountability, owner-declared risk and lifecycle labels, creation and trace references, and the absence of automatic compliance guarantees.

- Let each signed-in account create and edit one Clevr AI Analyst passport with a human owner name, purpose, declared scope, owner-declared risk, and descriptive lifecycle.
- Keep the passport identity stable across provider, model, and lifecycle changes; reject identity reassignment and cross-account edits.
- Accept Passport writes through the application proxy only with a valid session and a matching request origin, or the configured public app origin with browser same-origin metadata; reject cross-site requests and ignore forwarded headers as origin authority.
- Link new analyst traces to the signed-in owner's configured passport; leave historical traces unassigned and exclude Eclipse Mode requests from trace storage.
- Let owners inspect their passport metadata and paginated trace references; let superadmins inspect all owners' passports without editing another owner's passport.
- State that passport lifecycle and risk declarations do not enforce runtime restrictions, grant permissions, verify identity, or constitute security certification.

## Infrastructure

- Bind ChatGPT authorization requests to the allowlisted client's metadata and registered callback; permit exactly one successful exchange per unexpired authorization code.
- Run ChatGPT OAuth and MCP integration tests through a disposable PostgreSQL runner that excludes existing database configuration and provider credentials; execute both suites in source CI.

- Serve the OpenAI domain verification challenge at `/.well-known/openai-apps-challenge` with HTTP 200 and the exact configured plain-text proof, without authentication or redirects, on the app and MCP hosts.

- Store application data in Neon PostgreSQL.
- Store Payload content and administrator-authentication tables in the same PostgreSQL database.
- Use ephemeral PostgreSQL containers for local and CI validation.
- Manage database schema with Drizzle ORM migrations.
- Manage Payload schema with Payload migrations and generated types.
- Keep production and preview deployments connected to the configured Neon database.
- Return liveness health checks even while database readiness is reported as unavailable or degraded.
- Keep Railway authentication on the active request host unless a strict fixed auth URL is enabled.
- Start generated Railway output through a portable shell entrypoint.
- Keep edge route guards free of Node-only authentication and database modules.
- Normalize generated Edge route guard manifests during production packaging.
- Clean generated build output before production packaging.
- Apply the Retail POS integration schema during deployment before Retail pages or integration APIs query POS connection tables.

## Upload & Analysis

- Upload CSV files for AI analysis.
- Validate every uploaded and ingested file server-side through the central upload security validator before parsing, previewing, storing, or analyzing it: verify the normalized filename, the complete extension chain, the real content signature, and the declared MIME type, and never trust the filename, the extension alone, or the browser-declared type.
- Reject files whose extension chain hides an executable or renderable format (for example `invoice.pdf.html` or `report.xlsx.exe`) with a structured `UNSAFE_FILE_TYPE` error, and reject files whose contents do not match the format their filename claims with a structured `FILE_TYPE_MISMATCH` error; show a clear professional message and never expose filesystem paths, parser details, or detection internals.
- Enforce upload resource limits on XLSX ingestion: bound the decompressed archive size, the compression ratio, the worksheet count, and reject workbook archives that carry VBA macro projects before any parser decompresses them.
- Log upload security rejections with a timestamp, upload source, sanitized filename, claimed type, detected type, and rejection category, and never log file contents, credentials, tokens, or headers.
- Neutralize formula injection in CSV and spreadsheet exports of user-controlled values so exported cells cannot execute formulas when opened in spreadsheet software.
- Show Free plan dataset-limit responses as an informational upgrade state, not as an upload failure.
- Disable upload drag-and-drop after the Free plan dataset limit is reached until the user upgrades.
- Show Pro and Business upgrade actions from the Free plan dataset-limit upload state.
- Compare Free, Pro, and Business upload benefits in the dataset-limit upload state.
- Show uploaded datasets in structured tables with row counts.
- Store dataset category metadata for standard, retail, profitability, accountancy, and pre-bookkeeping uploads.
- Scan uploaded datasets with the Dataset Intelligence Engine to detect file structure, semantic column meanings, value types, business model, relationships, KPI candidates, dashboard metadata, confidence scores, and explainability.
- Build an authoritative business semantic profile before dashboard, AI Analyst, and generated-report outputs calculate or describe business metrics; classify supported dataset domains, map source columns to canonical concepts, expose ambiguity, block unsupported KPIs, record lineage, and keep marketplace, SaaS, accountancy, retail, profitability, and standard semantics isolated.
- Keep the Dataset Intelligence Engine modular with detector registries for current CSV and Excel-style tables and future PDF, image OCR, SQL, Snowflake, and API sources.
- Run Enterprise Dataset Intelligence scanners through a central orchestration foundation with registry-based scanner discovery, ordered execution, immutable shared context, progress reporting, structured logs, failure recovery, retry, resume, cancellation, and execution reports.
- Profile uploaded CSV and Excel physical structure with the Enterprise Dataset Intelligence structure scanner, including file metadata, encoding, delimiter, separators, language, timezone, worksheet layout, duplicate headers and rows, hidden and merged worksheet elements, data regions, footer rows, column data types, missing ratios, unique ratios, health scores, recommendations, fingerprints, confidence scores, and scanner step logs.
- Keep the Enterprise Dataset Intelligence structure scanner free of business meaning, KPI, dashboard, relationship, and AI interpretation decisions.
- Profile uploaded dataset columns with the Enterprise Dataset Intelligence semantic scanner by using configurable multilingual aliases, header similarity, sample values, detected data types, neighboring columns, statistical signals, confidence scoring, evidence, alternative matches, unknown-field review flags, semantic coverage, quality scoring, and cached deterministic profiles.
- Keep the Enterprise Dataset Intelligence semantic scanner free of business model classification, relationship inference, KPI generation, dashboard rendering, automatic learning, and user-data training decisions.
- Profile uploaded dataset business objects with the Enterprise Dataset Intelligence entity scanner by using semantic columns, sample value patterns, neighboring columns, dataset context, business vocabulary, dictionary matches, statistical analysis, cross-column validation, duplicate-candidate detection, entity statistics, confidence scoring, evidence, warnings, quality scoring, and scanner logs.
- Keep the Enterprise Dataset Intelligence entity scanner free of knowledge-graph writing, relationship inference, cross-dataset entity resolution, OCR extraction, connector extraction, vector search, active learning, and human-review workflow execution until those EDIE phases explicitly add those responsibilities.
- Profile relationships between detected dataset entities with the Enterprise Dataset Intelligence relationship engine by using entity profiles, semantic columns, column position, key evidence, value distributions, dataset structure, business vocabulary, cross-validation, confidence scoring, cardinality detection, graph output, relationship statistics, warnings, quality scoring, and scanner logs.
- Keep the Enterprise Dataset Intelligence relationship engine free of knowledge-graph persistence, AI reasoning execution, automatic KPI generation, root-cause analysis, recommendation generation, forecasting, industry detection, graph-database writes, cross-dataset relationships, streaming graph updates, active learning, human validation, semantic memory, vector search, and embedding-provider execution until those EDIE phases explicitly add those responsibilities.
- Profile organizational maturity with the Enterprise Dataset Intelligence business maturity engine by using business-model context when available, dataset size, entity count, relationship density, financial complexity, inventory complexity, store count, warehouse count, department count, currency usage, country presence, business vocabulary, historical data availability, data quality, confidence scoring, evidence, warnings, growth-stage detection, readiness scores, and maturity statistics.
- Keep the Enterprise Dataset Intelligence business maturity engine free of business-model classification, KPI discovery, dashboard personalization, recommendation generation, forecasting, investor assessment, benchmarking, ESG assessment, IPO assessment, M&A assessment, compliance assessment, risk and opportunity generation, active learning, and human-review workflow execution until those EDIE phases explicitly add those responsibilities.
- Discover relevant KPI candidates with the Business Intelligence universal KPI discovery engine by using EDIE structure, semantic, entity, relationship, business-model, and business-maturity outputs, configurable KPI definitions, dependency-aware availability, confidence scoring, evidence, category coverage, missing-data identification, plugin registration, quality scoring, and profile statistics.
- Keep the Business Intelligence universal KPI discovery engine free of dashboard rendering, KPI value calculation, recommendation generation, forecasting, what-if analysis, scenario planning, benchmarking, ESG scoring, investor scoring, banking scoring, IPO scoring, learning, active validation, graph analytics, streaming updates, and incremental KPI execution until later BIE phases explicitly add those responsibilities.
- Compose generated dashboard profiles with the Business Intelligence universal dashboard composer by using business-model signals, business maturity, KPI discovery, entity intelligence, relationship intelligence, dataset quality, widget library definitions, widget selection evidence, responsive layout rules, section priorities, confidence scoring, missing-data warnings, and dashboard statistics.
- Keep the Business Intelligence universal dashboard composer free of UI rendering, user personalization, drag-and-drop layout editing, interactive drill-down, cross-filtering, dashboard sharing, dashboard export, scheduled reports, embedded dashboards, live widgets, collaboration, dashboard comments, marketplace packs, white-label dashboards, mobile-app dashboards, AR/VR dashboards, KPI value calculation, and recommendation generation until later BIE phases explicitly add those responsibilities.
- Generate evidence-backed insight profiles with the Business Intelligence universal insight generation engine by using business-model signals, business maturity, relationship graph context, KPI discovery, entity statistics, semantic coverage, dataset quality, confidence scoring, priority scoring, duplicate and overlap detection, grouped insight categories, investigation guidance, logs, and statistics.
- Keep the Business Intelligence universal insight generation engine free of AI-written narratives, natural-language reports, personalized insight delivery, scheduled delivery, predictive insights, root-cause analysis, what-if analysis, simulations, recommendations, alerts, mobile notifications, chat integrations, email summaries, voice assistants, multi-language generation, and historical insight tracking until later BIE phases explicitly add those responsibilities.
- Generate evidence-backed recommendation profiles with the Business Intelligence universal recommendation engine by using business-model signals, business maturity, relationship graph context, KPI discovery, insight profiles, business health, risk indicators, confidence scoring, priority scoring, implementation difficulty, estimated benefit, required data, dependency mapping, duplicate and conflict detection, logs, and statistics.
- Keep the Business Intelligence universal recommendation engine free of AI decision execution, automated advisory workflows, workflow automation, ERP integration, CRM integration, POS integration, email delivery, Slack or Teams notifications, scheduled recommendations, recommendation learning, user-feedback learning, ROI tracking, success tracking, action confirmation, continuous optimization, benchmark comparison, and industry benchmark execution until later BIE phases explicitly add those responsibilities.
- Generate explainable forecast and scenario profiles with the Business Intelligence universal forecast and scenario engine by using historical data, KPI discovery, business-model signals, business maturity, insight profiles, recommendation profiles, relationship graph context, seasonality evidence, business rules, forecast model registration, confidence intervals, uncertainty warnings, scenario simulation, logs, and statistics.
- Keep the Business Intelligence universal forecast and scenario engine free of real-time forecasting, Monte Carlo simulation, digital twins, economic indicator ingestion, weather ingestion, competitor signals, AI self-learning, external API execution, supply-chain event ingestion, dynamic pricing execution, investment planning, capacity planning, workforce planning, multi-year forecasting, and strategic planning until later BIE phases explicitly add those responsibilities.
- Provide Dataset Intelligence Engine semantic metadata to dataset analysis, dynamic dashboard generation, and Dataset AI Assistant provider prompts.
- Generate dashboard KPI and chart candidates from detected semantic roles instead of fixed header-only assumptions.
- Route Standard Upload datasets to the generic dataset analysis route.
- Show one Standard Upload success panel with Dataset type, Rows processed, Columns detected, Analysis status, Open in Dashboard, and Upload Another File actions after a standard dataset upload completes.
- Reject temporary spreadsheet lock files whose filenames start with `~`, `~$`, or `.~` before parsing, storing, or analyzing uploaded CSV and Excel files.
- Build generated dataset reports from the full authoritative row set, use `dataset.rowCount` as the single report row-count source, and keep KPI totals, executive summaries, trend analysis, cost intelligence, recommendations, and provenance aligned to one dataset-scoped semantic mapping context.
- Rebuild legacy idempotent generated reports when stored report metadata lacks current row-use diagnostics or semantic context, so repeated report requests cannot return stale PDF content.
- Select a dataset-aware generated report profile for standard report generation, including local retail, e-commerce, SaaS startup, marketplace startup, investor portfolio, business consulting, professional services, generic business, profitability P&L, and accountancy ledger profiles.
- Display the SaaS Executive Report reporting period from the minimum and maximum recognized source periods used by SaaS latest-period and trend metrics; display one recognized period for single-period datasets and "Not available" only when the selected dataset has no valid recognized period.
- Limit the SaaS Executive Report final Results Summary data-status messaging to SaaS capability gaps such as plan, geography, or support-ticket fields, and do not request generic Revenue, COGS, Gross Profit, or Operating Expenses fields when SaaS-specific analysis is available.
- Render SaaS and startup standard uploads with source-backed unit-economics semantics: preserve company, plan, users, price per user, revenue, cost, profit, startup stage, country, and date fields; calculate profit from source profit or revenue minus cost; calculate profit margin and average revenue per user only from available columns; and exclude retail inventory, order-value, MRR, ARR, CAC, LTV, churn, burn, and runway metrics unless the uploaded dataset provides deterministic source fields.
- Resolve SaaS and startup uploads through a SaaS semantic capability profile that detects subscription snapshot, transactional SaaS, customer cohort, SaaS financial, hybrid SaaS, and generic SaaS structures; maps full-column canonical concepts; separates semantic confidence from capability coverage; derives only source-backed SaaS metrics; gates report sections by available capabilities; and sends matching suggested questions to AI context.
- Resolve SaaS MRR movement uploads with customer identity, plan, seats, MRR before, MRR after, MRR delta, movement type, period, and customer status columns as SaaS subscription movement data; render SaaS dashboard and report metrics from latest-period active customer state, aggregate movement MRR by movement type, and exclude e-commerce Revenue, Orders, Average Order Value, GMV, inventory, and COGS semantics.
- Render generic business generated reports with reliable invoice IDs as transaction identifiers when stronger order or transaction IDs are absent, exact `cost` fields as generic business cost totals, explicit `profit` fields as source-backed profit, profit margin as profit divided by revenue, no net-profit label for generic `profit` fields, and executive summaries that distinguish available gross profitability from unavailable operating and net profitability inputs.
- Render investor portfolio generated reports with Investor Portfolio classification from strong portfolio schemas, Total Invested summed from invested amount fields, Aggregate Company Valuations summed from latest valuation fields, portfolio company counts from company IDs, ownership averaged across portfolio rows, status counts from portfolio status, and combined portfolio-company annual revenue summed from annual revenue fields.
- Score Investor Portfolio Balanced Scorecard growth from cross-sectional portfolio company growth-rate fields, sector diversification, and stage diversification; do not use investment dates as reporting periods for growth-rate, annual-revenue, burn, runway, or valuation trends.
- Resolve standard generated reports with debit, credit, and account or journal column evidence as accountancy ledger reports before financial metric construction.
- Render accountancy ledger generated PDFs through the ledger report branch when the resolved report type or profile is accountancy or accountancy ledger, show Total Debits, Total Credits, Net Movement, and row/document KPIs, and keep Revenue, Gross Profit, Operating Profit, Net Profit, and margins unavailable without explicit P&L fields and account classification.
- Render paired Profitability generated reports with revenue and complete operating-expense uploads as a source-aware Profitability P&L: derive Operating Profit as Revenue minus Operating Expenses only when COGS is unavailable from the paired input contract, keep Operating Profit unavailable when the expense input is explicitly partial, keep COGS, Gross Profit, and Gross Margin unavailable without COGS, keep Interest Expense and Tax Expense unavailable unless explicit source rows exist, calculate Net Profit only from source-backed interest and tax inputs, display the full source reporting period, and mark expense category, expense amount, and period requirements available from the same canonical paired expense state used by Cost Intelligence.
- Calculate Profitability headline Revenue Growth through one canonical resolver that compares the latest complete monthly revenue period with the immediately previous comparable complete month, skips partial boundary months, sorts periods chronologically, withholds growth when fewer than two comparable periods exist or the previous comparable period revenue is zero, and shows the unavailable reason in dashboards, summaries, reports, recommendations, and Daily Health consumers.
- Persist paired Profitability uploads as one parent Profitability analysis that uses the stable parent analysis identifier, attaches the revenue and expense files as source inputs, stores combined source-row counts, and routes Generate Profitability Analysis, report generation, report opening, PDF downloads, Excel downloads, refreshes, and Dashboard context to the parent analysis instead of either child input file.
- Resolve differently structured Profitability revenue and expense files (CSV and Excel) into one canonical normalized record model through the universal schema resolver: explicit final amount columns win before quantity-times-unit-price or unit-cost derivation, gross-sales-minus-discount derivation runs only on rows that support the relationship, category/date/region/name/center columns never classify as amounts, value-shape and arithmetic validation guard every mapping, ambiguous amount columns withhold totals with warnings, and mixed currencies never silently combine.
- Render the existing rich Profitability analytics dashboard as the final view for active paired Revenue plus Expense analyses after async processing, navigation, and refresh; the view uses the active parent Profitability analysis before child dataset state and auto-detected dataset profiles, and its primary profit KPIs show canonical Revenue, Operating Expenses, Operating Profit, and Operating Margin.
- Keep paired Profitability dashboards on the canonical Profitability profile after async processing, refetch, refresh, navigation, and tab changes; use Revenue, Operating Expenses, Operating Profit, Operating Margin, Profitability Daily Health findings, Profitability Balanced Scorecard inputs, Profitability recommendations, and Profitability role labels for revenue and expense child files instead of child-file Marketplace, E-Commerce, inventory, seller, buyer, GMV, or low-stock semantics.
- Render local retail generated reports as Retail Executive Reports with revenue, COGS, gross profit, gross margin, and units sold from transaction rows; calculate current stock, inventory value, low-stock positions, reorder-required positions, out-of-stock positions, and stock by category from the latest store-product inventory snapshots; keep product or SKU count as distinct product IDs; show category gross margin that reconciles to total revenue and COGS, average order value only when reliable order identifiers or explicit order-level transaction grain exist, inventory intelligence, product/category/supplier intelligence, retail recommendations, and provenance.
- Prioritize local retail report recommendations around stockout and reorder risk, inventory cash exposure, weak product or category margins, supplier concentration, sales deterioration signals, dead or excess stock where supported, and missing operational fields; do not lead retail reports with generic missing interest, tax, or operating-expense P&L advice.
- Route Profitability Upload datasets to the Profitability workspace.
- Route Accountancy Upload datasets to the Accountancy workspace.
- Route Invoice, Receipt, Bank Export, and Pre-bookkeeping Upload datasets to the Pre-bookkeeping workspace.
- Process Accountancy and Pre-bookkeeping CSV, Excel, PDF, receipt, invoice, and bank-export uploads through type-specific server validators, parsers, extraction routes, original-file storage, structured validation/storage/parsing/database/extraction errors, duplicate retry protection, and failed-upload credit protection.
- Read Accountancy Business Profile context through the same saved Business Profile repository used by the Business page and display tax country, currency, fiscal year, VAT or sales tax, payroll, and fixed costs from that persisted profile only.
- Show Accountancy Business Profile loading, failure, and missing-field states separately so load failures never render as configured-field gaps.
- Route Retail uploads to the Retail workspace.
- Keep the main Dashboard free of retail-specific report sections and retail-only KPIs.
- Show retail-specific reports, inventory metrics, low-stock items, dead-stock items, products, and SKU details only inside the Retail workspace.
- Show dataset library rows with dataset type, upload source, destination module, and analysis status.
- Show only the working primary destination action in Dataset Library row actions, using Open dashboard for standard datasets and Open module for module-scoped datasets.
- Open a dashboard from a Dataset Library row by preserving the row dataset ID through navigation, selected dashboard statistics, semantic profile generation, report actions, and AI activity; render an unavailable state instead of falling back to another dataset when an explicit dataset ID cannot be loaded.
- Route dataset library clicks to the matching workspace for retail, profitability, accountancy, and pre-bookkeeping datasets.
- Delete selected Dataset Library rows only after user confirmation.
- Select and delete multiple datasets from Risk Intelligence and Dataset Library management controls without removing the existing single-dataset delete action.
- Send bulk dataset deletion through one collection-level request that carries immutable dataset IDs.
- Delete only datasets the signed-in user owns or an admin/superadmin is allowed to manage.
- Delete selected datasets together with dataset rows, AI request metadata, cost and audit references, activity references, generated reports, and stored upload files where available.
- Keep storage cleanup non-blocking and log missing or failed storage object cleanup server-side.
- Show deleted Dataset Library rows, overview counters, selected IDs, and sidebar usage from the latest successful delete result.
- Keep failed Dataset Library delete selections visible and selected when a bulk delete partially succeeds.
- Clear stale active dataset, Risk Intelligence, and Dataset AI Assistant state after deleting the active dataset by selecting another valid dataset or showing the empty state.
- Render Executive Dashboard Overview, Financial, Inventory, Geography, and AI & Activity tabs as in-place content panels under the tab bar without automatic scrolling, route navigation, page reloads, or duplicate stacked sections.
- Use title links, open/edit links, and row-end actions in dataset rows.
- Load dataset detail and dataset analysis pages through the same signed-in dataset access rules, with superadmin access across datasets.
- Redirect dataset detail to dataset analysis when detail-row loading cannot complete, without showing the datasets error page.
- Ask AI questions about uploaded datasets and receive structured answers.
- Enable session-based Ghost Mode for AI requests so UseClevr skips normal conversation history and content-level AI traces while preserving billing, security, operational metadata, cloud provider routing, Local AI behavior, dataset storage, and dataset isolation.
- Classify every selected-dataset AI Analyst question into a structured business intent before metric calculation or provider routing.
- Resolve selected-dataset metric questions through deterministic calculations for revenue, average order value, average selling price, order count, customer count, revenue grouping, rankings, concentration, risk, trend, customer growth, forecast baselines, comparisons, and margin.
- Resolve selected-dataset Marketplace revenue-worded questions with Marketplace semantics before generic analytical formatting: label gross merchandise value as GMV, label GMV-backed totals as Total GMV, label GMV-backed monthly answers as Monthly GMV or GMV trend, keep platform fee as Marketplace Revenue, group buyer questions by buyer fields, group seller or supplier-worded questions by seller/merchant fields, include the latest observed period in GMV trends, separate partial observed periods from complete comparable periods, and render missing inventory/stock evidence as unavailable instead of zero.
- Resolve selected-dataset Investor Portfolio questions with Investor semantics before generic analytical formatting: label `annual_revenue` as combined annual revenue of portfolio companies, preserve `annual_revenue` lineage, rank companies by annual revenue, latest valuation, growth rate, runway, monthly burn, and invested capital from source fields, reject revenue trend calculations when the only time field is `investment_date`, keep `investment_date` available for investment activity, and require semantic compatibility between every trended metric and its time dimension because a date field alone is insufficient.
- Resolve selected-dataset retail and inventory questions through deterministic calculations for top products, low stock, dead stock, inventory valuation, reorder recommendations, margin ranking, supplier exposure, revenue trends, slow-moving stock, inventory cash-flow risk, category gross profit, merchandising actions, stock coverage, and inventory turnover when validated source semantics provide the required fields.
- Return deterministic missing-evidence answers for selected-dataset retail and inventory KPI questions when validated source fields are unavailable, and do not route those known KPI questions to a cloud provider.
- Return deterministic SaaS MRR movement answers for current MRR, current ARR, MRR change by period, New MRR, Expansion MRR, Contraction MRR, Churned MRR, net MRR movement, active customers, top accounts, plan contribution, and churn signals when validated SaaS source fields are available.
- Execute specific selected-dataset SaaS metric intents before generic SaaS semantic capability explanations, so source-data churn, MRR, ARR, movement, active-customer, plan, and account-value questions return grounded calculations when validated fields are available.
- Interpret validated SaaS churn indicator fields such as churned, is_churned, churn_flag, is_churn, cancelled, and canceled as current churn state only when their values match supported boolean or status encodings.
- Calculate selected-dataset SaaS active customers from latest customer/account state, exclude validated churned or inactive customers, and report total, active, and churned customer counts with source lineage.
- Keep SaaS Churned MRR and net MRR movement unavailable when customer churn exists without validated pre-churn or churn-movement MRR evidence; treat validated zero churn as zero and missing churn evidence as unavailable.
- Return deterministic missing-evidence answers for recognized SaaS metric questions when validated source fields are unavailable, including plan, churn, customer, cohort, retention, CAC, LTV, runway, burn, MRR, ARR, and movement fields.
- Return a precise missing-data explanation when a requested metric lacks required validated columns, and do not replace the requested metric with a generic revenue summary.
- Refuse selected-dataset expense calculations when no validated expense category, cost field, debit classification, or trusted expense mapping exists, and offer only alternatives supported by the detected dataset semantics.
- Route supported dataset-aware AI Assistant KPI questions through a central analytical intent registry before provider routing.
- Answer selected-dataset AI Assistant questions from normalized dataset rows before provider routing when deterministic revenue, segment, risk, trend, best-segment, forecast-baseline, or summary answers are available.
- Interpret short dataset questions such as plan, segment, growth, forecast, risk, and best-segment prompts against the selected dataset context without requiring perfect wording.
- Analyze selected-dataset unusual transaction questions with validated transaction amount fields, IQR-based outlier thresholds, median and quartile evidence, invalid-value exclusion, and clear language that separates outlier candidates from largest transactions, suspicious activity, and fraud claims.
- Rank selected-dataset largest transaction questions by validated transaction amount fields without labeling the largest row as unusual unless anomaly evidence supports that classification.
- Send selected-dataset AI Assistant provider-backed questions to configured Gemini or Antigravity cloud AI when saved provider settings fail to load or no saved provider handles the request.
- Pass the configured Gemini provider key directly into the Dataset AI Assistant cloud fallback request so production does not depend on implicit SDK environment variable names.
- Return selected dataset context with Dataset AI Assistant cloud-provider failure responses so retryable production failures remain tied to the chosen dataset.
- Keep Dataset AI Assistant state, selected dataset routing, retry behavior, and dataset-grounded conversation separate from the Usy floating product assistant.
- Show classified Dataset AI Assistant failure states for no dataset selected, missing dataset, unauthorized request, empty dataset, provider unavailable, provider timeout, missing provider configuration, invalid provider response, network interruption, and internal failure.
- Preserve the failed Dataset AI Assistant question and show one retry action for the corresponding response state.
- Let AI Assistant users edit Human Control responses in a centered multiline dialog; save confirmed non-empty edits through override tracking; keep canceled edits and failed-save drafts from replacing the displayed answer.
- Log Dataset AI Assistant request diagnostics with request ID, dataset ID, dataset type, tenant, user ID, provider, model, processing stage, duration, HTTP status, and sanitized error only.
- Map uploaded dataset columns to canonical business fields with normalized names, confidence values, original column references, ambiguity handling, and dataset-scoped schema state.
- Calculate gross margin deterministically from revenue plus COGS, revenue plus validated gross profit, or validated gross margin fields.
- Never calculate gross margin from operating expenses alone and never infer COGS from an ambiguous generic cost field.
- Return structured unsupported analysis messages for missing revenue, missing COGS, ambiguous cost mapping, zero revenue, mixed currency, invalid numeric values, unavailable dataset context, unsupported dataset type, and insufficient data.
- Derive AI Assistant suggested questions from a central capability registry that reads only the active dataset's recorded capabilities, including canonical Profitability totals, expense categories, revenue composition, and metric provenance.
- Answer zero-row canonical Profitability datasets from stored canonical Profitability metrics and provenance instead of the empty-dataset refusal.
- Withhold suggestions for metrics the active dataset cannot support and offer the deterministic why-is-it-unavailable explanation when recorded provenance names the missing source data.
- Refresh selected-dataset suggestions deterministically for the active dataset only, with no AI provider dependency and owner-scoped cache keys.
- Filter AI Assistant suggested questions by selected-dataset semantic capabilities and deterministic answer capability before showing dataset KPI prompts.
- Show deterministic KPI results with Direct data analysis status and Last provider: Not required when no AI provider is needed.
- Answer declining sales segment questions from validated dataset rows by detecting a time column, sales or revenue metric, and segment-like dimensions before provider routing.
- Compare declining sales segment results across the two latest complete periods and exclude sparse trailing periods from period-over-period comparisons.
- Return direct calculated declining sales segment findings when the AI provider is unavailable or not needed for the numeric answer.
- Present declining sales segment findings in grouped AI Assistant sections for Startup Stage, Acquisition Channel, Plan, and Geography.
- Show the largest declining segment first within each group, limit each group to three visible rows by default, and let users expand groups with additional rows.
- Show declining sales segment result tables inside contained horizontal-scroll panels with readable headers and important columns first.
- Return structured dataset-schema errors for missing segment dimensions, missing time dimensions, missing sales metrics, and insufficient complete periods.
- Show AI Assistant provider status as Direct data analysis or Failed before provider execution when deterministic dataset handling completes or blocks before provider routing.
- Require a signed-in user for dataset upload, analysis, query, dashboard, prediction, investigation, and suggestion operations.
- Scope every persisted dataset read and calculation to the owning user.
- Never substitute another account's datasets when the current request has no signed-in owner.
- Keep each analysis request isolated from dataset state used by other requests.
- Open the AI Assistant from the dashboard sidebar.
- Keep dataset selection, suggested questions, and chat input visible in the AI Assistant.
- Generate contextual AI Assistant suggestions automatically after dataset selection by detecting retail, inventory, sales, finance, SaaS, generic, or canonical Profitability data from the dataset columns and recorded totals.
- Show at most eight capability-backed suggested questions for canonical Profitability analyses, ordered by usefulness.
- Cache AI Assistant suggestions per selected dataset and semantic suggestion version; show selected-dataset suggestions only when the server verifies semantic capability and deterministic answer execution for the selected dataset.
- Show a neutral empty state when selected-dataset suggestion generation returns no supported questions.
- Keep AI answers within the uploaded dataset scope.
- Show geographic dataset visualizations only when uploaded rows contain country, city, region, market, location, state, province, territory, area, or zone columns.
- Show a professional dark BI world map with detected location nodes, restrained flow lines, compact metric cards, hover tooltips, and top-location summaries when geographic columns are available.
- Show "No geographic data detected." and "Upload data with country, city, region, or location columns to generate a map." when no geographic columns are available.
- Never render fake geographic locations for datasets that do not contain geographic columns.
- Aggregate the World Map from the same dataset rows that drive the Dashboard KPI cards: geographic column filtering decides whether a row can be mapped, and no preview limit, sample, or date window may silently shrink the map's row scope below the KPI row scope.
- Classify date, numeric, text, boolean, identifier, and mixed CSV columns from representative values.
- Calculate profit, margin, ROAS, net profit, and LTV only when the dataset contains the required source columns.
- Name missing calculation columns instead of substituting proxy costs, lifespans, benchmarks, or values.
- Show forecast guidance when time columns, numeric business columns, or enough rows are missing instead of a generic forecast failure.
- Show Retail Inventory Analyst results as owner-readable inventory cards and scrollable tables.
- Show every Retail Inventory Analyst result row in the relevant table without hiding remaining products behind summary-only overflow text.
- Show SKU, product name, category, current stock, reorder point, units sold, revenue, cost, gross profit, margin percentage, last sale date, and order number in Retail Inventory Analyst rows when the uploaded dataset provides those fields.
- Explain each Retail Inventory Analyst low-stock alert with current stock, reorder point, recent units sold, and a reorder recommendation.
- Explain each Retail Inventory Analyst dead-stock row with recent sales level, days since last sale, stock value stuck, and a suggested discount, bundle, or stop-reorder action.
- Resolve Retail product identity by stable product ID (or Square variant ID) first, then SKU, then the normalized product name only when no stable identifier exists, so distinct products that share a display name never merge.
- Resolve Retail location identity by stable store/location ID first and the normalized location name otherwise, so one canonical inventory grain of product identity plus location identity drives stock, low-stock alerts, dead stock, slow movers, and top-profit rankings.
- Use each product/location item's latest dated stock snapshot as current stock, never a sum of repeated stock values, and treat equal timestamps deterministically by keeping the first row.
- Flag a Retail low-stock or reorder alert when current stock is at or below the product's own reorder point, apply the 10-unit default threshold only when no reorder-point column exists, and keep the alert calculation, summary wording, recommendation, and table rows on that one rule.
- Classify Retail dead stock as stock on hand with zero recorded units sold or no sale for at least 60 days, classify slow movers as stock with no sale for 30 to 59 days, and report insufficient data instead of a clean result when stock, sales, or date columns are missing.
- Rank Retail top-profit rows by gross profit at the canonical product/location grain so each location keeps its own profit, and derive margin from aggregated profit and revenue rather than averaging row margins.
- Count Retail orders and customers as distinct identifiers when those columns exist and show canonical product counts and product/location item counts separately.
- Feed Retail AI enrichment the deterministic engine findings and require the AI explanation to restate those numbers instead of recalculating inventory from sampled rows.
- Keep the Retail AI Insights Summary authoritative to the deterministic Retail snapshot: the headline and findings always come from the snapshot, AI enrichment fills explanation and recommendation only when it passes validation for generic ranking language, raw identifiers without product names, unexplained numbers, count conflicts, and metric claims the findings do not supply, and every rejected line falls back to the deterministic Retail text.
- Show Retail POS Connections at the top of the Retail workspace before CSV and Excel upload, with Square connection status, connect action, merchant name, locations, products, last sync, manual sync, disconnect action, imported record counts, sync history, last webhook time, and connection errors.
- Show the Retail POS Connections empty state as Not Connected when the signed-in user has no POS connection.
- Let authenticated retail users start Square OAuth from the Retail workspace through a server-created state value tied to the current primary business organization.
- Require `SQUARE_ENVIRONMENT` to equal `production` or `sandbox` exactly before Square OAuth, token exchange, webhook verification, or API sync requests run.
- Use the Square production OAuth authorization, token, revoke, and API endpoints only when `SQUARE_ENVIRONMENT=production`.
- Use the Square sandbox OAuth authorization, token, revoke, and API endpoints only when `SQUARE_ENVIRONMENT=sandbox`.
- Store Square OAuth access tokens and refresh tokens only as encrypted server-side values.
- Keep Square integration scopes read-only for merchant profile, catalog items, inventory, orders, and payments.
- Store Square merchant, location, product, variant, inventory, order, order-item, sync-run, webhook-event, and AI-insight records as organization-scoped retail data.
- Keep POS-connected retail data separate from standard, profitability, accountancy, and pre-bookkeeping datasets.
- Preserve CSV and Excel retail uploads as a supported retail data source alongside Square-connected data.
- Analyze connected Square accounts and uploaded retail datasets through one normalized retail analytics model with a Data source selector listing both source kinds.
- Resolve the selected retail data source server-side and enforce ownership on every analytics request so dataset and connection IDs never access another account's retail data.
- Represent the selected retail source in the Retail workspace URL so refreshes and deep links keep the same source, and fall back to the next available source when the selected source is deleted or disconnected.
- Compute Square retail analytics from synchronized UseClevr database records only, with order and line aggregation performed server-side.
- Show Square catalog counts, inventory quantities, and sync context in the Retail workspace without sales history, and report revenue, trends, top sellers, dead stock, slow movers, and profit as unavailable with an insufficient-sales explanation instead of inferring performance from catalog presence.
- Distinguish known stock quantities from reorder thresholds: Square does not synchronize reorder thresholds, so low-stock views show current stock and state that no threshold is provided rather than assuming one.
- Analyze exactly one selected retail source at a time without merging dataset rows and Square records into one analysis.
- Answer retail questions in the AI assistant from the selected connected source deterministically, answering catalog and inventory questions from synchronized facts and refusing sales-dependent questions when no synchronized sales history exists instead of silently using another dataset.
- Queue Square initial and manual sync runs without exposing provider tokens to the browser.
- Build Square OAuth authorization and token-exchange requests from one canonical server-side callback URL at `/api/integrations/retail/square/callback`.
- Resolve Railway test Square OAuth with `SQUARE_ENVIRONMENT=sandbox`, Square sandbox endpoints, and `https://test.useclevr.com/api/integrations/retail/square/callback`.
- Resolve production Square OAuth with `SQUARE_ENVIRONMENT=production`, Square production endpoints, and `https://useclevr.com/api/integrations/retail/square/callback`.
- Reject Square OAuth when the Square environment, application ID, callback URI, or stored OAuth state environment do not match the current deployment configuration.
- Allow the Square OAuth callback route through API proxy authentication so Square can return authorization results to the application.
- Complete Square OAuth callbacks from the stored server-side state record that binds provider, provider environment, organization, creator, expiration, and nonce.
- Redirect Square OAuth success and failure results to the Retail Integrations page with safe status and reason codes.
- Verify Square webhooks against the raw request body and configured notification URL before storing sanitized webhook metadata.
- Mark duplicate Square webhooks without processing the same provider event twice.
- Disconnect Square without deleting imported analytics data.
- Store AI answer feedback on the saved answer history item.
- Explain efficient AI usage for public users, dashboard users, and operators.
- Complete the usable-MVP and sales-validation exit gates before activating AI-differentiation or
  platform-expansion work.
- Keep Payload MCP limited to approved content tools and locked demo-account dataset summaries.
- Treat private customer MCP access, broader public APIs, data connectors, market intelligence, and
  Intelligence Cloud as future work until customer workflows, authorization, operating reliability,
  retention, and revenue justify expansion.
- Use AI interaction records to speed future development by preserving concise correction patterns, user expectations, and reusable lessons for developers working with multiple AI agents.
- Redact credential-like values before AI interaction traces are stored or exported.
- Map business KPI columns by explicit meaning, including quantity, product, country or region, and revenue.
- Generate Business Intelligence Engine Phase 1 output automatically after CSV or Excel upload.
- Profile uploaded datasets by columns, data types, missing values, duplicate rows, and invalid values.
- Detect business KPI columns for revenue, profit, cost, margin, inventory, customers, orders, products, and time.
- Calculate a 0-100 Business Health Score from data quality, KPI completeness, trend stability, and business risk signals.
- Detect business risks including declining revenue, falling margins, low stock, customer concentration, seasonal or trend anomalies, and outliers.
- Detect business opportunities including high-performing products, growth opportunities, upselling opportunities, inventory optimization, and cost savings.
- Show a concise executive summary and prioritized High, Medium, and Low recommended actions with reason, expected business impact, and confidence.
- Show Risk Intelligence as an authenticated dashboard module for supported standard, retail, ecommerce, SaaS, profitability, accountancy, investor portfolio, and pre-bookkeeping datasets.
- Treat ClevrSync Google Sheets datasets as first-class Risk Intelligence datasets through the same canonical semantic capability layer as uploaded datasets: judge eligibility on owner access, deleted/archived status, and deterministic semantic capability only, and never exclude a dataset by upload source, stored dataset type, or user-authored dataset name.
- Classify Risk Intelligence datasets through the authoritative business semantic profile so investor portfolio datasets use portfolio concentration and runway rules instead of operating revenue, margin, expense, or inventory claims, and so accountancy ledgers never claim revenue or profitability risks.
- Execute each Risk Intelligence rule only when its semantic dataset type matches, every required business concept maps to a confirmed column, and the metric is computable from that evidence; report every other rule in the result as not applicable with its reason.
- Explain every triggered Risk Intelligence rule from deterministic evidence: what happened, the measured value, the baseline and comparison value, the absolute and relative change, the periods or rows compared, the crossed threshold with all severity bands, why the severity is Low/Medium/High/Critical, the rule score with its importance weight and weighted contribution to the category formula, a business interpretation, and the suggested investigation; list evidence that is unavailable instead of fabricating it.
- Present the expanded Risk Intelligence finding business-first — what happened, why the severity applies, and the recommended investigation before a secondary technical calculation details disclosure — with every rendered value sourced from the deterministic explanation and no scoring constants or fixture values duplicated in presentation code.
- Display the internal Risk Intelligence ranking value (rule score × rule importance) as a labeled weighted contribution to the category score, never as a bare impact number, and expose the category and overall score formulas with their severity bands.
- Derive Risk Intelligence revenue trends only from a validated revenue or sales series column paired with a validated reporting-period dimension and at least two comparable periods from the same series; investment dates never serve as reporting periods.
- Parse and validate every Risk Intelligence date with the shared canonical date parser used by data cleaning and semantic profiling so a value cannot be valid in one module and invalid in another.
- Calculate Risk Intelligence on the server from semantically mapped dataset rows and centralized versioned rules.
- Score Risk Intelligence from 0 to 100 where higher scores mean greater risk, with Low at 0-24, Medium at 25-49, High at 50-74, and Critical at 75-100.
- Calculate category and overall Risk Intelligence scores from applicable rule weights only, exclude rules that cannot execute from both the numerator and denominator, and keep identical inputs producing identical scores.
- Keep Risk Intelligence isolated to one selected dataset or module scope at a time.
- Show an explicit Risk Intelligence dataset selector for eligible datasets, require a dataset choice when multiple eligible datasets exist, and clear deleted, stale, or ineligible selections without falling back to another dataset.
- Show Risk Intelligence summary cards, severity counts, last calculated time, dataset scope, prioritized findings, recommendations, and source links.
- Show "No supported business data is available yet. Upload or connect a dataset to generate risk intelligence." when supported data is unavailable.
- Require the Hybrid AI Lite dashboard-insights entitlement before Risk Intelligence page and API calculations run, while the official superadmin account keeps unrestricted access.
- Reject direct Risk Intelligence API requests from normal Free accounts and from users who do not own the requested dataset.
- Store Accuracy Engine retrieval documents by authenticated dataset owner, dataset ID, dataset type, source type, source record ID, content, metadata, embedding metadata, content hash, language, and ingestion timestamps.
- Detect Accuracy Engine database retrieval mode as `lakebase_hybrid`, `pgvector_fts`, or `fts_only` without crashing when Lakebase or pgvector extensions are unavailable.
- Keep Accuracy Engine retrieval separate from deterministic KPI calculations; SQL calculates exact KPI values and retrieval supplies context for explanation.
- Ingest only retrieval-relevant dataset summaries, column descriptions, product identities, supplier identities, invoice or receipt text, report explanations, controlled summaries, and document chunks.
- Require authenticated dataset ownership or admin/superadmin access before Accuracy Engine ingestion or retrieval runs.
- Require dataset ID and tenant-scoped filtering for every Accuracy Engine dataset-context search.
- Combine semantic and keyword Accuracy Engine results with Reciprocal Rank Fusion, deduplicate by retrieval document ID, and return bounded context only.
- Route Business Intelligence Engine narrative generation through the Universal AI Adapter while keeping deterministic calculations in the backend.
- Offer Hybrid AI Lite to Pro users.
- Offer Hybrid AI MEGA to Business users.
- Give the official superadmin account unrestricted Hybrid AI Lite, BYOK, Local AI download, Local AI setup, all AI modes, and unlimited AI provider access without requiring a paid subscription.
- Explain Hybrid AI plan access in customer-facing plan copy.
- Use UseClevr Helper as the desktop bridge for Hybrid AI private analysis.
- Keep normal Hybrid AI UI branded as UseClevr Hybrid AI, Private AI Analysis, Local AI Engine, Secure runtime connected, and Files stay on your device.
- Keep technical runtime names, internal engine names, and model names out of normal customer UI.
- Register every Hybrid AI capability in a centralized feature gate with a required Lite or MEGA tier and upgrade explanation.
- Enforce Hybrid AI feature access on backend routes and server actions before local-provider chat, dataset-aware Hybrid AI chat, AI provider testing, provider health checks, provider saves, provider routing, and mode changes run.
- Resolve Hybrid AI and BYOK page access from the same centralized superadmin-aware entitlement object that drives global subscription status.
- Preserve `null` as the unlimited AI provider limit and display it as Unlimited.
- Show the AI provider database migration warning only when provider settings or mode storage cannot load.
- Include Hybrid AI Modal, Private Chat, CSV/Excel Analysis, Dashboard Insights, AI Provider Management, Provider Health Checks, Auto Mode, Local Mode, Cloud Mode, AI Assistant integration, and Dataset-aware chat in Hybrid AI Lite.
- Include Multiple AI Providers, Provider Fallback, Multi-document Analysis, AI Reports, Audit Logs, Workflow Automation roadmap, and UseClevr Helper roadmap in Hybrid AI MEGA.
- Mark AI Agents, Deep Research, Background Tasks, Business Assistants, Team AI, and Local Knowledge Base as coming soon MEGA modules.
- Limit Hybrid AI Lite users to one configured AI provider and route only that provider through BYOAI execution.
- Let Hybrid AI MEGA users configure multiple providers and fallback routing.
- Show upgrade dialogs when users try to use a Hybrid AI feature that their active plan does not include.
- Log blocked Hybrid AI feature attempts server-side with user ID, role, subscription tier, feature ID, required tier, source, and safe message.
- Test Hybrid AI feature gates for Lite users, MEGA users, expired subscriptions, trial accounts, and superadmin access.
- Show an AI Providers settings page.
- Let signed-in users configure Ollama, LM Studio, OpenAI-compatible, OpenAI, Anthropic, Google Gemini, and Azure OpenAI providers with provider name, type, base URL, optional encrypted API key, model, enabled state, default-provider state, fallback-provider state, and priority.
- Store AI provider API keys encrypted on the server and never return saved keys to the browser.
- Test AI provider connections through a signed-in server endpoint and show connection status, latency, model confirmation, available models, and clear failure messages.
- Check every enabled AI provider through a signed-in server endpoint and store reachability, latency, available models, last checked timestamp, classified error status, and last error message.
- Show AI provider status badges for Healthy, Unreachable, Auth failed, Model missing, Fallback ready, and Offline mode active.
- Show a Hybrid AI Chat page in the AI Analyst area for signed-in users to test configured providers through the universal AI adapter before running business analysis.
- Route Hybrid AI Chat messages through `/api/hybrid-ai/chat` with OpenAI-compatible message input, server-side provider execution, no browser-exposed API keys, and visible provider name, model, local/cloud route, fallback, and unavailable states.
- Let users select a dataset inside Hybrid AI Chat and ask questions through `/api/hybrid-ai/dataset-chat`.
- Build Hybrid AI dataset-chat context from dataset metadata, schema, row count, detected columns, backend KPI extracts, column profiles, grouped summaries, and bounded sample rows instead of sending full large datasets to the model.
- Show Hybrid AI dataset-chat status for selected dataset, provider used, local/cloud route, summarized context size, and cloud fallback privacy warnings.
- Let users choose Auto, Local only / Offline mode, or Cloud only routing from the AI Providers settings page.
- Route AI analysis and assistant chat through the universal AI adapter before using the default cloud fallback.
- Route dataset executive summaries, predictive summaries, analyst narratives, investigation findings, comparison narratives, query explanations, and report chat through the universal AI adapter before using the default cloud fallback.
- Support OpenAI, Anthropic, Google Gemini, OpenAI-compatible, Ollama, and managed UseClevr Cloud provider routes.
- Keep dependency audit enforcement active in CI, remediate advisories with compatible published patches, and document only unavoidable temporary residual advisories with exact package versions, dependency paths, exposure, mitigations, and review triggers.
- Store user-owned provider API keys only as server-side AES-256-GCM encrypted values with versioned encryption metadata.
- Require `AI_PROVIDER_ENCRYPTION_KEY` before saving or using provider API keys.
- Never send decrypted provider keys to the browser, AI traces, audit logs, analytics, provider status payloads, or error responses.
- Reject custom provider base URLs that use unsupported schemes, embedded credentials, metadata hosts, private network ranges, loopback addresses, link-local addresses, localhost aliases, or DNS targets that resolve to private ranges.
- Allow localhost only for the explicit Ollama/local provider flow through the local connector path.
- Use Automatic mode to apply privacy, task complexity, local availability, BYOK priority, and the user's UseClevr Cloud fallback setting.
- Use Local mode to route through Ollama/local AI and show a clear local-runtime-unavailable error when the local runtime cannot answer.
- Use BYOK mode to try the default enabled user provider first, then other enabled BYOK providers by priority.
- Require at least one added and enabled AI provider before BYOK activates: block BYOK mode saves without one, mark the BYOK mode card "Provider required" with Add-provider guidance, and return the specific BYOK provider-required error from analysis, assistant, and report routes instead of a generic background failure.
- Use UseClevr Cloud mode to route directly to managed UseClevr Cloud AI.
- Use the user's UseClevr Cloud fallback setting before default cloud AI handles a failed or missing BYOK route, and never fall back to cloud for a missing BYOK provider unless that setting is explicitly enabled.
- Let users choose default provider status and priority from the AI Providers settings page.
- Check provider health with a non-customer prompt before sending analysis data to a configured provider.
- Classify provider connection tests as connected, invalid key, model unavailable, endpoint unreachable, rate limited, provider error, or configuration error.
- Show the AI Assistant provider state for each response, including Local AI active, Cloud fallback active, Offline mode active, local provider unavailable, and provider unavailable.
- Route existing AI Assistant chat through the same Hybrid AI provider routing, dataset-aware context builder, fallback rules, Local only cloud blocking, and provider status display as Hybrid AI Chat.
- Allow AI Assistant users to ask general questions without a selected dataset and use summarized dataset context automatically when a dataset is selected.
- Let Usy answer spontaneous UseClevr questions in English, German, Dutch, French, Spanish, Hungarian, Romanian, and Swedish, replying in the detected user language when possible.
- Detect Swedish questions through word-based Swedish lexemes rather than å/ä/ö characters alone, because those vowels overlap with German and Hungarian.
- Answer Swedish questions for product capabilities, uploads, plans, prices, AI credits, ClevrSync, language support, cancellation, and historical-data retention with the same deterministic content as the other supported languages.
- Accept Swedish in the Usy contact payload schema and reply to Swedish contact-flow prompts, summaries, confirmations, and cancellations in Swedish.
- Show a compact Usy header badge that cycles through supported languages and explains that Usy replies in the language the user writes.
- Give Usy UseClevr-aware fallback answers for uploads, datasets, AI credits, plan limits, Retail analysis, Accountancy analysis, invoice processing, receipt processing, reports, downloads, billing, subscriptions, Business Profile, troubleshooting, and upgrade flow when no live AI provider answers.
- Keep Usy focused on UseClevr business-data workflows and answer unrelated general-chat topics with a polite same-language redirect to UseClevr uploads, credits, reports, billing, and analytics.
- Keep Usy ClevrSync answers limited to the Google Sheets connector per plan entitlement, describe CSV and Excel as normal direct uploads, and state that OneDrive and SharePoint are not part of the product.
- Show an AI Privacy Status panel in the AI Assistant with the latest provider, local or cloud route, offline mode state, and fallback status.
- Store metadata-only AI request audit entries for chat, dataset analysis, report generation, and recommendation requests, including provider, model, request timestamp, mode, local or cloud execution location, routing reason, latency, token counts when available, fallback use, success state, dataset ID when available, and safe failure reason.
- Keep AI privacy audit logs free of raw prompts, model responses, API keys, and sensitive dataset content by default.
- Show AI Activity under Settings so normal users see only their own AI provider usage and superadmins see provider usage across workspaces.
- Keep BYOAI setup independent from Hybrid AI installers, helper downloads, and auto-detection.
- Show Bring Your Own AI as the recommended Hybrid AI modal path.
- Link Hybrid AI setup calls to the AI Providers settings page.
- Present UseClevr Helper as Phase 2 advanced automation until signed helper binaries exist.
- Keep UseClevr Helper download controls disabled while binaries are unavailable.

## Privacy Shield

- Detect sensitive dataset columns before AI analysis by column name and simple regex patterns.
- Treat name, email, phone, address, customer_id, iban, tax_id, birthdate, location, salary, and similar identifiers as sensitive fields.
- Show a small warning before AI analysis when sensitive fields are detected.
- Offer a checkbox labeled "Anonymize sensitive data before AI analysis".
- Replace sensitive values with stable placeholders when anonymization is enabled.
- Use placeholder families such as Customer_001, Email_001, Phone_001, Address_001, IBAN_001, TaxID_001, Birthdate_001, Location_001, and Salary_001.
- Continue AI analysis only with the anonymized dataset when anonymization is enabled.
- Save a simple privacy report containing file name, detected sensitive fields, anonymization true or false, and timestamp.
- Keep the privacy shield lightweight and avoid enterprise DLP, blockchain, or complex permission flows.

## Downloads & Reports

- Generate PDF reports from analysis results for Pro and Business users.
- Keep the dashboard in a no-data state when the authenticated workspace has zero active datasets, with Active Datasets and Rows Processed shown as 0 and analytical KPIs shown as No data instead of fallback scores or stale values.
- Hide current Executive Daily Health scores, confidence, priorities, recommendations, report generation, and full-brief navigation when no active dataset exists.
- Show the existing Generate Report action beside View Full Daily Brief in the Executive Daily Health dashboard header, using the explicitly selected dashboard dataset or the dashboard's canonical latest dataset as the report scope.
- Record report-generation AI cost telemetry against the deployed database schema, preserve credit reservation and finalization outcomes, and return customer-safe report errors when non-critical telemetry logging fails.
- Keep generated Executive BI PDF reports structured as corporate documents with page-level hierarchy, discreet UseClevr branding on the cover, financial metric source classification, unavailable-state charts, cost data requirements, Balanced Scorecard comparison guardrails, dataset-grounded recommendations, provenance, and no numeric output for missing financial fields.
- Compare strongest and weakest Business Balanced Scorecard perspectives only when at least two perspectives have valid comparable scores.
- Present a dashboard time-series panel as a trend only when aggregation yields at least two distinct valid periods with usable metric observations; collapse duplicate rows of the same period into one point, exclude invalid or null dates, and never duplicate a single observation or manufacture dates to draw a line.
- Render a metric snapshot panel with the deterministic current value and a time-series-insufficiency explanation when the metric exists but a valid trend does not, and render an unavailable panel that names the required source fields when the metric cannot be calculated.
- Label the Executive Daily Health brief score as Business Health Score, label its deterministic signal-based confidence as Analysis confidence, label the workspace composite health card as Workspace Health Score, and keep the Business Balanced Scorecard title distinct so no two scores imply they are the same calculation.
- Show concise methodology explanations for the Business Health Score, its analysis confidence, and the Business Balanced Scorecard overall score on the dashboard, with the full BBSC methodology remaining in the BBSC report.
- Compare strongest and weakest Business Balanced Scorecard perspectives only when at least two perspectives have valid comparable scores.
- Track downloads by dataset and report entry.
- Combine charts and table details in PDF exports.
- Use separated row actions for viewing, downloading, and deleting report rows.
- Keep private report search, listing, deletion, and downloads scoped to the owning user.
- Let super-admins search and manage report entries across users.

## Subscriptions & Billing

- Show Free at $0/€0, Pro at €40/month or €480/year, and Business at €420/month or €5,040/year on EUR-default billing surfaces.
- Show Pro market prices as €40/month for the EU, £35/month for the UK, $45/month for the US, and CA$65/month for Canada, with UK Pro yearly at £410/year on the matching billing surfaces.
- Show Business monthly prices as €420/month for the EU, £360/month for the UK, $485/month for the US, and CA$680/month for Canada, matching the live Stripe market prices on all matching billing surfaces.
- Use the Free plan with limited AI credits as the only free UseClevr entry point, and do not advertise separate trial periods on public landing or pricing surfaces.
- Use shared monthly and yearly paid-plan pricing as the canonical source for subscription cards, billing settings, checkout, upgrade prompts, public pricing, FAQ answers, assistant answers, Stripe checkout labels, and sales-facing product copy.
- Render public pricing amounts and billing intervals from shared billing data with translation-protected markup so browser translation cannot change the visible number, currency, or period relationship.
- Show customer-facing plan feature lists from the shared billing plan source, limiting Free to CSV and Excel upload, 50 AI credits, 2 datasets, basic AI insights, retail dashboard, and community support; limiting Pro to 500 AI credits, 25 datasets, AI business analysis, revenue analysis, margin analysis, stock detection, reports, exports, and priority support; and limiting Business to Pro benefits, 5000 AI credits, 250 datasets, larger file uploads, Accounting AI, invoice processing, receipt processing, and dedicated support.
- Keep future enterprise features hidden from pricing and upgrade surfaces until their customer workflow is production-ready.
- Show Account settings as a professional control center with centered wide content, Profile,
  Company, Subscription, and Security sections, visible completion indicators, a Continue Setup
  action, and a right-side Setup Progress and Account Status rail instead of generic quick tips.
- Keep Account settings plan cards, plan text, and plan buttons fully visible by giving the main
  settings content enough horizontal space beside supporting sidebars.
- Show selected-plan review and terms panels as readable centered Account settings panels with
  enough width for plan details, terms, and action buttons.
- Show selected-plan terms and payment confirmation in a compact two-column desktop layout with
  terms beside accept/payment actions.
- Accept `plan=pro`, `plan=pro_monthly`, `plan=business`, and `plan=business_monthly` in checkout, show Pro and Business as switchable paid packages, and send only the canonical plan, selected billing interval, and market to checkout APIs.
- Resolve Stripe price IDs on the server from the selected paid plan and market, using Pro `USECLEVR_PRO_PRICE_EUR`, `USECLEVR_PRO_PRICE_GBP`, `USECLEVR_PRO_PRICE_USD`, and `USECLEVR_PRO_PRICE_CAD` values or their `STRIPE_PRO_PRICE_ID_*` aliases.
- Resolve yearly Pro checkout from the selected market with `STRIPE_PRICE_PRO_EUR_YEARLY`, `STRIPE_PRICE_PRO_GBP_YEARLY`, `STRIPE_PRICE_PRO_USD_YEARLY`, or `STRIPE_PRICE_PRO_CAD_YEARLY`, using the matching `*_ANNUAL` aliases when configured.
- Resolve Business EUR checkout with `STRIPE_BUSINESS_PRICE_ID_EUR`, `STRIPE_PRICE_BUSINESS_MONTHLY`, or `STRIPE_PRICE_ID_BUSINESS_MONTHLY`, and resolve Business yearly checkout with `STRIPE_PRICE_BUSINESS_EUR_YEARLY`, `STRIPE_PRICE_BUSINESS_GBP_YEARLY`, `STRIPE_PRICE_BUSINESS_USD_YEARLY`, or `STRIPE_PRICE_BUSINESS_CAD_YEARLY`, using the matching `*_ANNUAL` aliases when configured.
- Show paid checkout as available only after the server confirms the selected paid plan, billing interval, and market have an approved amount and a configured Stripe price ID.
- Use Subscription as the single customer-facing entry point for subscription management, with Overview, Billing, AI Usage & Credits, and Terms & Conditions tabs.
- Redirect legacy Billing and Credit Rules settings routes to the matching Subscription Management tabs.
- Show upgrade modals with the selected plan name, monthly price, and a visible secure-checkout button.
- Route upgrade prompts for paid plans to the checkout review page so users choose a market and accept terms before Stripe Checkout opens.
- Carry the Endorsely referral cookie from the public homepage through sign-in or registration and include a valid referral ID in Stripe Checkout Session metadata for subscription purchases.
- Redirect successful paid-plan checkout session creation to the Stripe-hosted checkout page.
- Show a visible checkout error in the upgrade modal when Stripe Checkout session creation fails.
- Use a checkout review step before terms acceptance and payment.
- Start the secure payment flow after terms acceptance.
- Verify successful checkout sessions against the signed-in user.
- Verify checkout redirects with signed, time-limited server tokens.
- Sync subscription status from the payment provider.
- Give newly registered Free accounts exactly two included analyst credits.
- Limit Demo mode to the same Free plan rule source: 50 AI credits, 2 datasets, 5,000 rows per dataset, CSV and Excel upload, and Basic AI Insights.
- Show sidebar Analyst Credits for limited accounts from the current dataset count and dataset
  limit, with the progress bar full when the Free plan reaches 2 of 2 datasets.
- Block upload, analysis, and report-download continuation for Free users after both included analyst credits are used, and show a Stripe upgrade path.
- Let superadmin and admin accounts use unlimited analyst credits without decrementing included credits or showing upgrade blocking.
- Let Stripe webhook requests reach signature verification without requiring a browser session.
- Return an unavailable-checkout error when a paid plan has no configured payment price instead of reporting an unpersisted checkout success.
- Open the hosted billing portal for users with linked payment customers.
- Let users manage subscription, usage, downgrade, and cancellation from account billing.
- Limit free analyst credits and prompt upgrades when credits run out.
- Route mistyped dashboard settings links to Profile settings.
- Cancel or end a Pro or Business subscription only through the existing subscription architecture: move the account to Free through the Stripe-authoritative lifecycle, and preserve every existing customer dataset, report, analysis, connector dataset, setting, and credit balance without deletion, recreation, migration, or reassignment.
- Record the verified paid subscription tier and the subscription end moment on the account profile when a paid subscription ends, and treat datasets created before that end moment as the account's preserved historical data.
- Show an end-of-subscription notice on the subscription page that states "Your subscription has ended. Your existing data is safe.", names the previous plan, and offers two separate actions: reactivate the Pro or Business subscription, or purchase the permanent historical data unlock with a one-time payment.
- Place preserved historical datasets in a locked read-only state after the subscription ends: keep them visible with the stored names, dates, and row counts, block row content, stored analysis, and AI question answering on them, and keep datasets created while on Free fully usable within Free plan limits.
- Price the one-time historical data unlock at fixed regional amounts — Pro $29 USD / €25 / £22 / C$40 and Business $149 USD / €130 / £112 / C$210 with USD as the Stripe base currency — for accounts whose archived paid tier is Pro or Business, resolve the tier and the Stripe Price ID on the server from the archived profile tier, and never accept a client-supplied tier or price.
- Grant the permanent historical data unlock only from a signature-verified one-time Stripe Checkout `checkout.session.completed` webhook whose PaymentIntent and amount match the configured unlock tier: keep the account on Free, create no recurring subscription, grant no Pro or Business usage capacity, store the PaymentIntent reference, and treat webhook replays and second purchases as duplicates without re-charging or re-granting.
- Never unlock historical data from a checkout success redirect, a cancelled checkout, or a failed payment.
- Resolve the paying account only through the authenticated user bound at checkout creation, verify the paying Stripe customer against the profile, and keep user-owned historical datasets inaccessible to other accounts.
- Reactivate a Pro or Business subscription to restore full access to all preserved historical data automatically without duplicating datasets and without charging for an already purchased permanent unlock.
- Preserve a purchased permanent historical data unlock through later resubscriptions and later cancellations, keeping the account unlocked after any subsequent downgrade without a second payment.
- Keep superadmin data access unchanged by the locked historical data state.

## Business Profile

- Use Business Profile as the SME business-intelligence and pre-accounting context layer.
- Store Business Profile setup exactly once in `business_profile`, keyed by `organization_id`.
- Upsert Business Profile wizard saves into the existing organization profile record instead of inserting duplicate setup records.
- Read Business Profile context for Business, Accountancy, Tax, Compliance, Reporting, and AI from the same organization-scoped profile record.
- Revalidate Business, Accountancy, Tax, Compliance, Reporting, Pre-bookkeeping, and Profitability after successful Business Profile saves.
- Show missing Business Profile values as "Not configured".
- Show a one-step-at-a-time global Business Profile wizard with progress, save-and-continue,
  optional-section skipping, review/edit controls, and a green completion state.
- Open Business Profile setup in a compact centered modal that shows one clear question, one answer
  area, Back, Next, Skip optional question, Save progress, final review, and completion checkmark
  controls.
- Adapt Business Profile question wording, examples, and placeholder recommendations to the selected
  business model where context is available, including SaaS, retail, manufacturing, and services.
- Validate filled Business Profile values before step changes, show clear inline feedback for
  invalid percentages, negative amounts, unrealistic values, and incomplete required setup fields,
  and keep skipped optional fields from breaking calculations.
- Show 100% Business Profile completion when the visible required profile fields are filled, and do
  not count hidden tax, payroll, insurance, fixed-cost, or internal setup fields against that badge.
- Move keyboard focus through Business Profile steps, announce save and validation states, and keep
  selectable answer controls accessible through keyboard navigation and visible focus states.
- Show only the Business Profile Setup launcher before onboarding starts, then show the saved
  profile summary after completion.
- Keep Business Profile setup out of long-form database-admin layouts.
- Collect at least 25 owner-answerable Business Profile questions covering company identity,
  country, state or region, legal structure, industry, business model, currency, fiscal year,
  VAT or sales-tax registration, VAT or sales-tax rate, corporate or income tax rate, local or
  state or trade tax, tax payment frequency, employee count, payroll salary, employer
  contributions, health insurance, pension or retirement, unemployment insurance, workers
  compensation, business insurance, fixed costs, debt or leasing payments, inventory or material
  cost percentage, payment processing fees, return or refund rate, gross margin target, net margin
  target, cash reserve target, and growth target.
- Skip payroll salary and employer-contribution questions when employee count is 0, skip the VAT
  or sales-tax rate question when the business is not tax registered, show USA state and
  sales/payroll tax fields for USA businesses, and show VAT plus corporate or income tax fields for
  EU businesses.
- Collect company information, editable country tax suggestions, unlimited tax entries, employer
  contributions, insurance, fixed costs, revenue model, cost structure, and business goals.
- Keep Business Profile global across countries and require users to confirm or edit every
  suggested value before analysis treats it as business context.
- Attach confirmed Business Profile context to future CSV analysis, dashboard analysis,
  profitability, KPI, margin, tax, cash-flow, risk, forecast, and recommendation prompts.
- Combine uploaded financial rows with confirmed Business Profile values before producing
  profitability, tax, payroll, fixed-cost, margin, forecast, cash-flow, risk, and recommendation
  outputs.
- Show warnings when uploaded data is missing tax, insurance, payroll, fixed-cost, currency, fiscal
  year, target margin, growth goal, or risk-tolerance context that affects analysis confidence.
- Show a conflict warning and ask the user which value to use when uploaded data disagrees with
  confirmed Business Profile currency or tax assumptions.
- Never invent missing Business Profile values; show missing values as missing and lower confidence
  when the profile is incomplete.
- Keep onboarding focused on Business Profile, Accountancy, Dataset Upload, and Analysis.
- Show lightweight Business completion and Accountancy completion percentages.
- Open Business as a top-level workspace with the businesses listing first.
- Create and update owned business profiles, archive and restore secondary profiles, and permanently
  delete an owned secondary profile only after it is archived.
- Show profile, location, tax, financial, and review subpages inside the Business workspace.
- Open business row edit links on the matching business profile.
- Open new business creation as a blank business profile.
- Show business review readiness inside the Business overview.
- Show saved business profile details when dedicated business records are unavailable.
- Support subscription-tier business limits, primary business storage, archive and restore states, operating entities, and cached country tax context.
- Collect company name, industry, location, website, and description.
- Show identity, contact, and operations sections in Business Profile.
- Collect baseline company identity, operating location, industry, contact, currency, and tax context.
- Separate user-entered values, estimates, and professional-verification items in tax-sensitive outputs.
- Keep tax, legal, insurance, and financing outputs framed as business-intelligence estimates or user-provided context, not professional advice.
- Keep Business Profile lightweight enough for SMEs, startups, freelancers, agencies, e-commerce companies, local services, restaurants, logistics, construction, real estate, and small manufacturers.
- Show review flags for missing details that lower AI confidence.
- Show business completion in the topbar.
- Link incomplete business fields to Business Profile.
- Offer English, German, French, Hungarian, Romanian, and Swedish from the dashboard language selector.
- Persist language preference across sessions.

## Accountancy

- Show Accountancy as a dashboard workspace with overview, reporting, tax, and compliance sections.
- Show the same owner-selected overview, reporting, tax, and compliance context in Payload for
  superadmin operators.
- Keep Accountancy as the financial overview hub with financial overview, tax context, reporting, compliance tools, and quick actions.
- Show the Accountancy empty state with the Open Pre-bookkeeping action so users without accountancy data can start uploading.
- Show a real Accountancy error only when server data loading fails.
- Keep every accountancy upload inside the Pre-bookkeeping workspace; Accountancy renders no bookkeeping uploader, bookkeeping package form, or bookkeeping queue.
- Use saved Business Profile context for Accountancy tax country, currency, fiscal year, VAT or sales tax, payroll, and fixed-cost assumptions.
- Show monthly close readiness for business profile, financial dataset, and tax context.
- Show reporting metrics from connected datasets.
- Show tax region and business activity from the primary business profile.
- Show compliance checks for business profile, operating location, and industry context.
- Show one canonical CSV, Excel, and PDF-Scan uploader in Pre-bookkeeping for file upload, dataset creation, AI review, transaction review, categorization, VAT handling, duplicate detection, bookkeeping package, and accountant exports.
- Detect the uploaded or dropped file format from the actual file so a supported CSV, Excel, PDF, or scan file is accepted from any format tab, and show a neutral unsupported-format message for other extensions.

## Support

- Create usable local accounts during social login and registration.
- Personalize the authenticated dashboard greeting from profile first name, full name, session name, email username, or a safe fallback.
- Show the latest uploaded retail dataset as a premium AI business report with executive KPIs, summary insights, revenue and profit analytics, inventory intelligence, product performance, supplier and category analysis, ABC classification, forecast notes, recommendations, and report footer.
- Gracefully skip optional report sections when supplier, category, date, or financial columns are missing.
- Keep long report tables scrollable so large product lists remain usable.
- Create the user and profile as one successful account setup outcome, and remove the user record when profile creation fails.
- Require email-password registrations to verify the registered email with a 6-digit hashed, single-use confirmation code before sign-in opens the dashboard.
- Require email-password sign-ins to complete a fresh 6-digit hashed, single-use confirmation code before each dashboard session starts.
- Store email verification records with user or email, hashed code, purpose, 10-minute expiry, used timestamp, attempts, and created timestamp.
- Limit verification to five wrong attempts and keep resend-code actions on a 60-second cooldown.
- Send verification codes through a server-only Resend integration using `RESEND_API_KEY` and a verified `EMAIL_FROM` sender.
- Expose a guarded Resend status endpoint and diagnostic send command for Railway email delivery checks.
- Log verification email Resend failures on the server with sanitized provider settings and API response details while keeping secrets and verification codes out of logs and returning safe client-facing errors.
- Log email-password signup, verification, proof consumption, and credentials sign-in outcomes on the server with masked email addresses and without logging passwords or verification codes.
- Allow a temporary superadmin-only fallback verification code when `ADMIN_AUTH_BYPASS_ENABLED=true`, matching only `ADMIN_AUTH_BYPASS_EMAIL`, checking `ADMIN_AUTH_BYPASS_CODE` on the server, and keeping the bypass code out of client logs and server logs.
- Combine sign-in and sign-up in tabs on the login page.
- Offer email-password sign-in, email-password sign-up, email verification, password reset, and the built-in demo account as the MVP authentication paths.
- Keep Google and LinkedIn social sign-in unavailable in the MVP authentication surface.
- Keep the login page free of social sign-in provider buttons, social sign-in dividers, and social sign-in configuration alerts.
- Show built-in base-role and superadmin demo credentials on the login page for app and admin testing.
- Authenticate the built-in superadmin account with the `superadmin` session role and allow protected administrator pages.
- Keep built-in base, demo, and superadmin identities locked to fixed IDs, emails, roles, and credentials.
- Persist built-in account dashboard preferences, onboarding, business setup, and uploaded datasets in the database.
- Give built-in accounts unrestricted dataset upload and analysis access for product testing.
- Use compact inner labels in login fields.
- Require strong signup passwords with length, character variety, and personal-information checks.
- Keep login and sign-out redirects on the active app host.
- Keep Auth.js configured with credentials and demo providers only.
- Keep Google and LinkedIn social sign-in environment variables unnecessary for MVP authentication.
- Keep generated app links on a safe public app origin, never on the internal server bind host.
- Convert local development redirects from `0.0.0.0` to `localhost` before sending them to the browser.
- Keep ClevrSync Google Sheets OAuth authorization, token-exchange, success, and error redirects on the canonical public app origin in deployed environments.
- Renew Google Sheets access automatically using encrypted credentials stored for the connector owner. Ask the user to reconnect Google Sheets when Google requires consent and ask the user to sign in again when their UseClevr session expires.
- Display one Google Sheets connection state in every supported language. Disable Preview and Sync when Google authorization is unavailable and support manual spreadsheet URLs when Drive discovery permission is missing.
- Reconnect Google Sheets on the existing connector. Refresh the linked dataset in place and advance its last-synced timestamp after a successful sync.
- Accept authentication redirects only for the current origin, local development origins, or HTTPS UseClevr origins.
- Redirect signed-out dashboard requests before nested layouts or pages access session-owned data.
- Use a compact default text scale across public and dashboard pages.
- Show the current UseClevr logo as the browser tab favicon from the single `/6.svg` asset.
- Show logo, Hybrid AI, search, help, credits, display controls, profile settings, sign-out, and notices in the global topbar.
- Start authenticated sidebar page content below the sticky top navigation with consistent spacing so the first greeting, heading, or report title stays fully visible.
- Show Business, Accountancy, and Retail sidebar badges from the latest saved Business Profile
  status; keep Required only for missing or incomplete profiles, switch to a green completed
  check at 100%, and route incomplete Business clicks directly to Business Profile setup.
- Keep topbar items on one line with consistent icon color and compact hover targets.
- Show a host-specific keyboard shortcut in the dashboard search trigger.
- Give the topbar search trigger the same subtle, stationary hover highlight as the other topbar icons, with no glow, lift, or layout shift.
- Show a simple sun/moon theme toggle in the global topbar.
- Use full-height hover and click targets in the dashboard topbar.
- Use a horizontal subpage bar for account profile, preferences, subscription, billing, and activity pages.
- Search app pages, datasets, reports, and FAQ answers from the dashboard search overlay.
- Limit operator-only search results to super-admin users.
- Use dashboard search context in chat support.
- Collapse and expand the desktop sidebar from the compact control beside Dashboard.
- Show Terms, Privacy, copyright, social links, and coming-soon app badges in the global footer.
- Serve globally oriented Terms of Service and Privacy Policy pages at `/terms` and `/privacy` that cover GDPR, UK GDPR, CCPA, CPRA, international users, cross-border processing, Stripe payment processing, AI processing, and worldwide SaaS subscription terms.
- Link Terms and Privacy pages to each other and keep legal links internal across public, authenticated, and checkout surfaces.
- Show a global cookie consent banner only until the user chooses Accept all, Essential only, or saved preferences; store choices under `useclevr_cookie_consent` with essential cookies always enabled and analytics plus product-improvement cookies optional.
- Let optional analytics and product-improvement scripts check reusable cookie-consent helpers before loading.
- Render upgrade prompts and paid-plan cards only after authenticated usage, plan, and role state resolves; never treat unresolved admin or superadmin sessions as Free users during app-page loading.
- Open social links in a new page.
- Show App Store and Google Play coming-soon badges.
- Show notices in the topbar inbox with a persistent count.
- Describe failed page scripts, background requests, and API requests directly in notices.
- Show high-value account, billing, dataset, profile, business, upload, analysis, registration, and subscription activity.
- Create and track support tickets from the Tickets page.
- Use a table-first ticket queue with dedicated new and edit pages.
- Support ticket row selection and bulk resolution.
- Use the ticket subject as the edit link, show an edit link below it, and keep row actions at the end.
- Use a consistent bordered table shell across dataset previews, admin lists, business lists, downloads, and support queues.
- Start management table rows with selection controls and place bulk and create, upload, or refresh actions in the table header.
- Keep page titles, breadcrumbs, and subpage navigation separate from the page body.
- Use optional body sidebars for supporting information while the center workspace remains focused on primary data and forms.
- Let public visitors request a demo or contact the team from the Contact page.
- Give super-admins a ticket queue with support notes and resolution controls.
- Persist support tickets, support notes, billing settings, and referral events in the database when database access is configured.
- Answer account, billing, dataset, report, credit, and Hybrid AI questions in the dashboard FAQ.
- Show protected operator FAQ content for authorised platform staff.
- Show Usy as the official UseClevr AI Business Intelligence Assistant in the floating assistant panel.
- Use the female Usy avatar in a premium circular frame with bright cyan, electric cyan, lilac, and soft-purple glow.
- Keep the Usy assistant header compact with title, subtitle, online badge, and close button aligned without overlap or clipping.
- Let users minimize Usy from the header and restore the same conversation from the floating avatar without clearing messages, context, or the current chat state.
- Center the main Usy avatar inside the welcome card with generous whitespace.
- Animate the Usy avatar with a reduced-motion-safe compact breathing pulse, close soft outer glow, and subtle floating motion.
- Let Usy answer public, dashboard, and operator FAQ scope according to the current audience.
- Let Usy use the dedicated deterministic Usy chat endpoint with current route, user role, plan, and usage context.
- Let Usy answer only from approved UseClevr knowledge, structured intent routing, and safe fallback wording.
- Match short natural Usy messages such as price pro, business price, upload not working, forecast failed, and credits to the correct topic.
- Keep Usy guidance role-aware for public visitors, normal users, admins, and superadmins.
- Let admin and superadmin Usy act as UseClevr Company Brain Lite for platform customers, plans, credits, uploads, errors, AI traces, billing settings, discount rules, MCP tokens, failed analyses, user issues, and platform status.
- Let admin and superadmin Usy help answer which customer has problems, why upload or forecast failed, which users reached limits, which plan is active, where billing issues are, what happened in AI traces, and what to check next.
- Do not let Usy expose platform-brain or admin guidance to normal users.
- Keep Usy billing answers on current monthly prices: Pro is €40/month and Business is €420/month.
- Do not let Usy mention annual pricing unless the current prompt provides an official annual price.
- Keep Usy clear of the footer on public pages and aligned to the right when the assistant panel is open.
- Open Usy as a desktop floating panel and a mobile bottom sheet.
- Position the opened Usy desktop panel below the top browser and app header with visible breathing room.
- Structure the opened Usy panel as fixed header, welcome or conversation content, and fixed compact input so only the content area scrolls.
- Use a prompt-style message box, bright cyan-lilac clickable suggestion chips, and high-contrast message bubbles in Usy.
- Keep starter suggestion chips on the Usy welcome screen.
- Show up to five contextual follow-up suggestion chips directly below the latest Usy answer.
- Let users click any Usy follow-up chip to send that question immediately.
- Keep Usy focused on AI companion guidance and render the contact message step as part of the Usy conversation, not as a standalone embedded support form.
- Route Usy product answers through deterministic approved UseClevr knowledge, role-aware intent routing, and same-language response handling instead of free-form provider fallback.
- Keep Usy separate from the Dataset AI Assistant; Usy directs uploaded-data analysis, KPI, forecast, trend, risk, and business-performance questions to the Dataset AI Assistant or the matching existing feature.
- Let Usy prepare contact requests for Sales, Technical Support / IT, Billing, Management, and Executive Management through a progressive flow: department selection first, then a dedicated Message step (10–500 characters with a live 0/500 character counter), then name, reply email, and optional company collection, with name and reply email prefilled from the verified session for signed-in users.
- Keep the selected Usy contact department stable across the message and contact-detail steps, and reject empty, whitespace-only, under-10, and over-500-character messages on the client and the server.
- Route clear product questions during Usy contact collection through the existing role-aware knowledge router in all eight supported languages; return the unchanged contact draft with the answer, exclude the product question from the contact message, and let users resume collection, confirm a complete request, or explicitly cancel it.
- Deliver the exact typed request text in the confirmed Usy contact payload: natural marker words such as "about" never truncate or rewrite the message, multi-line requests keep their text, and combined one-shot requests keep their full message after the marker.
- Require explicit user confirmation on a Usy contact-request summary before UseClevr sends the server-side handoff.
- Send confirmed Usy contact requests only from the server to the configured n8n webhook with validated payloads, rate limits, bearer authentication, and authenticated user and organization identifiers only when available for the current tenant.
- Submit each confirmed Usy contact request to the n8n webhook exactly once: a duplicate confirmation of an already-delivered request returns the success confirmation without a second webhook call, an in-flight duplicate gets a safe wait answer, and a failed or unreachable webhook returns a retryable error while the chat keeps the confirmed request ready to retry.
- Tell users truthfully when the Usy contact handoff is not configured, and never expose webhook URLs, webhook secrets, contact email addresses, system prompts, internal architecture, admin-only information, or another customer's data.
- Route the confirmed Usy contact payload's category unchanged so the n8n workflow delivers Sales, Technical Support / IT (support@useclevr.com), Billing, Management, and Executive Management requests to their matching destinations.
- Show expandable FAQ answers.
- Show feedback, chat support, and ticket links above the dashboard FAQ list.
- Answer display, contrast, and text-size questions in public and dashboard FAQ.
- Show ticket creation on the Tickets page.
- Separate user help and operator help with a section bar.
- Filter operator notes from the dashboard FAQ for super-admins.
- Keep product-update waitlist signup usable during local development.

## AI Interaction Learning

- Record concise correction patterns, user expectations, and reusable lessons after each completed request/response cycle.
- Route durable learning into the smallest matching files for the audience instead of storing one large summary.
- Use the post-interaction hook to prepare future developers for repeated AI collaboration work.
- Use super-precise instruction language in AI guidance, TODO rules, changelog rules, and docs so
  the active AI agent can see who must act, what must change, and where the change belongs with no
  vagueness.
- Keep founder-facing project documents, sales planning, and project-control references separated from the current product docs when that split improves clarity.

## Public Content

- Keep the existing homepage, privacy, and terms routes available.
- Keep public pages, public navigation, call-to-action buttons, pricing cards, footer links, and the Usy assistant contained within phone, tablet, laptop, and desktop viewport widths without clipped text, hidden actions, or horizontal page overflow.
- Show public news at `/news` with individual news detail pages.
- Seed five starter news entries for first-use admin testing.
- Serve homepage, privacy, and terms copy from Payload when CMS content exists, and keep fallback copy available.
- Open Payload admin at `/admin`.
- Use Payload admin as the operator workspace for CMS content, dashboard business profiles,
  accountancy review, support issues, and administrator dataset uploads.
- Combine Payload operator sign-in and sign-up in tabs on the same login page.
- Create self-registered Payload operator accounts with the base role.
- Keep Payload operator authentication on email and password only.
- Preserve the built-in superadmin role when its dashboard session authenticates through Payload.
- Match Payload admin typography, colors, control radius, navigation surfaces, and light/dark
  backgrounds to the dashboard design system.
- Structure Payload admin with a left main-menu rail, topbar, compact page header, body subheader,
  focused center workspace, and responsive right information panels.
- Link Payload admin navigation directly back to the signed-in dashboard.
- Require a Payload superadmin session for business-profile changes, support-issue updates, and
  administrator dataset uploads.
- Hide product-operation navigation and AI actions from non-superadmin CMS users, and show a clear
  permission message when a non-superadmin opens an operation URL directly.
- Require the operator to select the owning dashboard user before creating a business profile or
  uploading a dataset.
- Keep business and dataset records in their existing owner-scoped Drizzle tables when operators
  manage them through Payload.
- Let Payload superadmins edit business identity, location, legal structure, accounting method,
  tax registration, tax type, tax rate, and reporting currencies in the existing company setup
  record.
- Store support issues in the Payload Issues collection and use the same records for dashboard
  ticket creation, customer status updates, and operator review.
- Open the dataset-aware AI Assistant from a Payload modal into the dashboard user session so
  dataset ownership and AI trace attribution remain enforced.
- Open Hybrid AI controls from the Payload topbar through the shared modal workflow.
- Allow only Payload superadmins to edit public content.

## Payment Provider Setup

- Show payment provider connection status before customers reach checkout.
- Restrict payment provider configuration to super-admins.
- Show secret key and webhook secret readiness on the payment setup page.
- Keep Stripe as the active payment provider.
- Load the Stripe plugin in Payload when Stripe server credentials are configured.
- Add PayPal only when a second checkout provider is required.

## Credit Rules & Referrals

- Use personal referral codes, statistics and rewards for registered users with no partner record or a pending or rejected application. Classify new signups for active partners as commercial. Block new referrals during suspension and after termination. Keep existing attributions unchanged.

- Keep the Referral Center open after the account check. Show an Open Partner Program link only when the referral API returns the active partner dashboard. Navigate only when the visitor selects the link.

- Open referral links (`/signup?ref=<code>`) to logged-out visitors with no authentication requirement; the visit-tracking route is a public endpoint that only records the click, sets the httpOnly attribution cookie, and redirects to signup.
- Preserve the referral attribution through the full signup flow with an httpOnly cookie so redirects and email verification never lose the referrer.
- Configure referrals needed for one analyst credit.
- Toggle referral credits on or off.
- Prevent self-referral rewards.
- Make referral rewards idempotent.
- Manage referral rules, customer levels, and discount rules from the super-admin sidebar.
- Track referral clicks, signups, and paid conversions automatically from the referral link visit, the verified signup, and the Stripe subscription lifecycle; normal users cannot manually create or alter referral events.
- Confirm each referral attribution once per referred account at the database level, keep it immutable after signup, and never switch a referred account to a different referrer.
- Grant 5 AI credits per verified referred signup and 25 credits per referred paid customer through the central credit ledger, exactly once per referred account, with full audit metadata.
- Confirm a paid referral only from an active Stripe subscription synced by the existing webhook lifecycle, never from checkout creation, redirects, or client success pages.
- Derive Clicks, Signups, Paid Users, and Credits Earned from canonical referral records, counting only finalized non-reversed rewards.
- Detect Stripe refunds for referred customers and keep automatic reversal disabled until business policy defines reversal timing; superadmins reverse referral rewards deliberately with a recorded reason and idempotent, non-negative credit adjustments.
- Restrict referral inspection and correction to superadmins with server-side authorization and a recorded actor, reason, old state, and new state.

## Customer Management

- Show the last 100 account, subscription, and dataset activity events in Settings.
- Show recent product activity across users for super-admins.
- Show customers with plan, signup date, last login, referral source, login count, and dataset count.
- Queue customer invites from the customer list.
- Show built-in demo and super-admin accounts at the top of the customer list.
- Show customer total, Pro and Business count, free count, and active-in-last-30-days count.
- Use read-first customer tables with focused edit pages.

## Customer Levels & Discount Rules

- Define five customer tiers from Explorer through Champion.
- Configure tier thresholds for interactions, page visits, uploads, credits used, and logins.
- Reward configurable analyst credits from customer tiers.
- Create, edit, enable, and disable discount rules.
- Support free-plan discounts, percentage discounts, referral rewards, and stacking behaviour.
- Use read-first tables before focused edit pages for customer levels and discount rules.

## Hybrid AI

- Use the shared modal pattern for the Hybrid AI popup.
- Open the Hybrid AI popup from the dashboard topbar.
- Show Pro and Business plan options to free users inside the Hybrid AI popup.
- Show Windows, macOS, and Linux UseClevr Helper download cards with platform-specific installer names marked coming soon until signed binaries exist.
- Use UseClevr Helper localhost health, status, and private-analysis chat checks only in local development sessions.
- Keep production browser health checks same-origin and report UseClevr Helper as unavailable without calling localhost.
- Expose Hybrid AI module feature flags from the UseClevr Helper status response.
- Unlock Hybrid AI Lite and Hybrid AI MEGA modules in the web app from the authenticated subscription, using one shared helper installation.
- Include Hybrid AI Modal, Private Chat, CSV/Excel Analysis, Dashboard Insights, AI Provider Management, Provider Health Checks, Auto Mode, Local Mode, Cloud Mode, AI Assistant integration, and Dataset-aware chat in Hybrid AI Lite.
- Include Multiple AI Providers, Provider Fallback, Multi-document Analysis, AI Reports, Audit Logs, Workflow Automation roadmap, and UseClevr Helper roadmap in Hybrid AI MEGA.
- Mark AI Agents, Deep Research, Background task execution, Business assistants, Team AI, and Local Knowledge Base as coming soon MEGA modules.
- Keep future Hybrid AI modules modular so new module flags extend the helper contract without creating another desktop app.
- Show UseClevr Helper offline, setup-needed, and secure-runtime-connected states in branded wording.
- Keep Hybrid AI optional and keep cloud analysis workflows available when the helper is offline.
- Show Hybrid AI Lite to Pro users and Hybrid AI MEGA to Business users.

## Sales Planning

- Use stage gates for sales readiness milestones: materials draft, demo readiness, early adopter release, general availability.
- Review sales materials against `requirements.md` and `CHANGELOG.md` after every release.
- Log sales objection patterns, competitor positioning gaps, and pricing blockers in the lessons log.
- Track sales material accuracy as part of the release process.
- Manage sales artefacts (one-pager, demo scripts, demo datasets, objection handling) as project products with defined quality criteria and stage gate approvals.

## Payload MCP

- Expose MCP tools through Payload MCP with per-key tool permissions.
- Keep authenticated Payload MCP under `/api/payload/mcp`.
- Route `mcp-test.useclevr.com/api/payload/mcp` to Payload Streamable HTTP MCP with a server-held API key.
- Expose only locked demo-account dataset metadata and stored analysis through the public test
  connector; never expose uploaded rows or customer-owned datasets.
- Require a customer-data authorization flow before the ChatGPT MCP app accesses private customer datasets.

## Partner invitation recovery

- Require the approved invitation and a code sent to its email address before granting application-scoped agreement access; retain authenticated verified-email onboarding as an additional supported entry point.
- Give invited applicants safe invalid, expired, used, incorrect-code and exhausted-code messages with retry, agreement continuation and partner-team renewal paths.
- Hash invitation tokens and scoped sessions, authenticate stored verification-code hashes, expire codes after ten minutes, limit each code to five attempts, and consume invitations atomically.
- Superadmins renew approved invitations with an audit reason; renewal replaces the token hash and revokes existing scoped sessions while retaining the application, linked identity, partner account, signatures and audit history.
- Applicants establish partner credentials through the existing authentication infrastructure only after a provider-confirmed agreement and its encrypted signed PDF and evidence archive are available. Verified existing passwords and OAuth identities retain their login mechanism.
- Partners use `/partner` and its existing application equivalent for scoped customers, verified sales, commissions, contracts, referrals, monthly performance, payouts and contact profile. Contact changes do not amend signed legal identity or commercial terms.
- Suspended or inactive accounts do not receive eligible new commissions; missing signed financial terms, unsupported currencies and unresolved payment evidence remain non-payable review states.
