## [Unreleased]

### Added

- Explain Work With Us and the Reseller & Enterprise program in Usy and open the matching application form.

- Credit eligible subscription purchases to the Endorsely affiliate who referred the customer.

- Show Delete beside View on every commercial partner row so superadmins can review eligibility and remove test accounts for email reuse.

- Let superadmins delete eligible pending or rejected partner registrations after confirmation so applicants can reuse the same email address.

- Confirm Work With Us and Reseller applications and legal identity submissions, and show partners their current agreement review and signing invitation status.

- Let partners and authorized company signers execute agreements inside UseClevr with email verification, explicit consent, private signed copies and tamper-evident evidence, without a paid signature provider.

- Let invited partners verify email, review and sign agreements, establish login credentials, and use a dedicated portal without customer signup or a paid subscription.
- Give partners private customer, sales, performance, agreement, payout and contact views, and let administrators renew invitations with audited notes.

- Let administrators manage reviewed partner agreements, ordered electronic signatures, private signed copies and delivery retries, with legally approved contracts required before separate commercial activation.

- Let business partners apply with company details, track administrator review, and complete separate commercial onboarding before partner activation.

- Let verified account holders apply to the Global Partner Program, check review status, and receive referral tools after administrator approval.

- Give commercial partners a dashboard for referrals, levels, payment-based commissions, refunds, and settlements, with audited administration and financial reports.

- Explain Agent Trust Passport through Usy and let users open their passport in AI Governance → Transparency.

- Let users manage an Agent Trust Passport in AI Governance to record their analyst's human owner, purpose, scope, declared risk, lifecycle, and linked activity.
- Usy now understands Swedish and answers every supported topic, including billing, planning, and contact requests, in Swedish.
- The dashboard language selector now offers Swedish alongside the existing languages.
- Usy now understands French and answers every supported topic, including billing, planning, and contact requests, in French.
- The dashboard language selector now offers French alongside the existing languages.
- Cancelling a subscription now moves the account to the Free plan while all existing datasets, reports, and analyses stay safe in UseClevr.
- The subscription settings now show an end-of-subscription notice, confirm that the existing data stays safe, and offer reactivation or a one-time permanent unlock of the historical data.
- Former Pro customers can unlock their historical data permanently for $29 one-time, and former Business customers for $149 one-time, with no subscription attached.
- Locked historical datasets stay visible with their names, sizes, and dates, and reopen automatically the moment the subscription reactivates.

### Fixed

- Let customers with pending or rejected partner applications copy their personal referral links, track signups and earn referral rewards.

- Keep the Referral Center open after account checks and let active partners choose when to open the Partner Program.

- Refresh Google Sheets access automatically and show a single connection status with a reconnect action that keeps the worksheet and dataset linked.

- Recognize active UseClevr sessions before prompting a user to sign in again for Google Sheets.

- Show both partner programs and their application buttons when users ask Usy for a general partner program overview.

- Update the partner program selection when a user opens a different application from Usy while keeping the entered form details.

- Update application dependencies to address published security advisories.

- Let superadmins delete eligible pending and rejected partner accounts with unused invitations or incomplete onboarding, and explain which records block deletion.

- Render dashboard loading screens on the server and keep idle database disconnects from terminating the application.

- Keep generated partner agreements retryable when local signing credentials or document keys require configuration repair.

- Keep applications recoverable during email or storage failures and calculate payable commissions from verified collected subscription revenue and each partner’s signed commercial terms.

- Explain partner invitation failures separately and let partners sign in with the invited account while keeping their onboarding link.

- Accept authenticated partner signing updates across supported callback formats while rejecting conflicting application identities.

- Keep partner customer activity accurate when billing providers send updated cancellation formats.

- Answer product questions during unfinished Usy contact requests while saving the draft so users can resume it without losing their details.

- Answer multilingual Passport and AI-agent ownership questions with product guidance and direct navigation, and distinguish technical problems from human-contact requests.

- Let signed-in users create and edit their Agent Trust Passports behind HTTPS application proxies with account ownership and cross-origin protection enforced.
- Bind ChatGPT account linking to verified client callbacks and reject repeated or concurrent use of an authorization code.

- Show a Usy minimize control beside close so users can hide the panel and reopen their current conversation from the floating avatar.
- The Usy header badge rotates through all eight supported languages, cycling continuously from English through Swedish.
- The top-bar search button now shows the same subtle, stationary hover highlight as the other top-bar icons, with no glow or movement on hover.
- Risk Intelligence now includes datasets connected through ClevrSync from Google Sheets when their retail data supports the same deterministic rules, so connected and uploaded datasets with equivalent data receive the same risk eligibility.
- Risk Intelligence now lets users explicitly choose among eligible datasets, including connected Google Sheets Retail datasets, and clears stale selections instead of falling back to another dataset.
- Suggested questions now appear for Profitability analyses in the AI Assistant, generated from the capabilities the selected dataset actually supports instead of an "unavailable" empty state.
- The AI Assistant answers why unavailable metrics are missing (like gross profit without cost data) instead of suggesting calculations the dataset cannot support.
- Profitability analysis now recognizes rebate-style discount columns as line components through row-level arithmetic, so revenue totals no longer double-count them and real ledger files resolve to their true revenue.
- Profitability analysis now reads correct totals from gross line values that already include discounts or taxes, recognizes expense categories from differently named category columns instead of marking every expense Uncategorized, and understands camelCase column names in uploaded CSV and Excel files.
- Profitability reports now show Revenue Growth only from comparable complete monthly periods, so partial-month uploads no longer produce misleading extreme growth percentages.
- Profitability analysis now reads revenue and expense totals correctly from differently structured CSV and Excel files, including quantity-times-unit-price schemas, gross-sales-minus-discount schemas, and European number formats.
- Profitability analysis now withholds totals and explains why when two amount columns cannot be told apart or when a file mixes currencies, instead of showing a wrong combined number.

- Profitability analysis now recognizes explicit revenue and expense amount columns in separate files, so generated previews and reports use final row totals instead of unit prices, unit costs, tax fields, or quantity-multiplied amounts.
- Retail AI Insights summaries now show only business-readable analysis from the deterministic Retail engine, so raw product codes, unexplained numbers, and generic ranking text never replace real Retail findings.
- Retail uploads with differently named columns (like sale_date, branch_code, receipt_no, qty, and inventory_qty) now map to the same reliable analysis instead of showing supplier names as products, money amounts as units sold, or impossible margins.
- Top Profit Products now shows an honest result when analysis finds no profitable items, instead of asking you to connect a source you already have.

- Retail now identifies each product by its own product ID or SKU first, so different products that happen to share a display name keep separate stock, alerts, and profit instead of being merged into one item.
- Retail low-stock alerts now fire when stock reaches each product's own reorder point, and the summary, recommendations, and tables all use that same rule instead of claiming stock is "below 10".
- Retail top-profit rankings now show one row per product at each location with that location's real profit, instead of merging locations and reporting inflated amounts.
- Retail order counts now count each order and customer once, and product counts show distinct products separately from product-at-location inventory items.
- Retail inventory now uses each product's latest recorded stock count, so repeated stock rows in transaction exports never add up into fake stock levels or wrong inventory values.
- Retail now reports "insufficient data" instead of a clean result when stock, sales, or date information is missing, so empty dead-stock or low-stock sections never hide unknown data.
- Retail AI summaries now restate the exact deterministic analysis numbers instead of recalculating inventory from sampled rows.
- Retail dashboard summaries now stay based on Retail findings after upload, so generic dataset insights never replace the authoritative Retail result.

- Retail upload analysis now counts each product at each location once, so repeated transaction rows no longer appear as duplicate products or inflate stock, and stock always reflects the latest recorded count.
- Retail product lists now show the store location for each low-stock, dead-stock, and top-profit item so multi-store uploads are readable.
- Retail now keeps connected Square accounts and uploaded datasets fully separate: with both available you pick the source to analyze, and a removed source no longer silently switches you to the other kind.
- Retail uploads show their deterministic stock and sales analysis immediately and display the reason whenever the AI summary cannot load.
- Retail AI enrichment now works when UseClevr Cloud is your selected AI mode, even if the separate cloud-fallback switch was turned off earlier.
- Referral links now open the signup page for logged-out visitors instead of returning an error, so shared referral links work again.
- Referrers now receive their signup reward credits reliably, including accounts that have not used credits yet.

- BYOK stays unavailable until an AI provider is added and enabled, shows "Provider required" on the AI mode card, and returns a clear provider-required message instead of a generic background failure; UseClevr Cloud only takes over after explicitly enabling cloud fallback.

### Changed

- Show UK Pro at £35/month and Canada Pro at CA$65/month across pricing, checkout, and assistant answers so the displayed prices match the approved Stripe prices.
- Show Business at £360/month for the UK, $485/month for the US, and CA$680/month for Canada so Business checkout matches the live Stripe prices for those markets.

### Dev

- Resolve four high security advisories affecting CSV parsing, shared utilities and editor tooling so the dependency audit passes.

- Promote the verified TEST build through one release workflow with required-check diagnostics and one production publication per approved revision.

- Promote an approved Railway test build through read-only database schema validation for app-only releases.

- Remove temporary partner validation snapshots and browser profiles after passing and failing runs so local build artifacts stay intact.

- Control the single-branch repeated extglob matcher flaw behind the withdrawn high advisory with reproducible package patches and regression tests, because the registry lists no fixed release yet; the audit gate passes on registry feed sync with no allowlist change.

- Check native signing database prerequisites without changing hosted data.

- Add partner invitation regressions for verified email ownership, expiry, reuse and consistent database lookup.

- Bind test deployment artifacts to the dedicated TEST service independently of Railway environment placement.

- Retain sanitized historical sandbox diagnostic evidence without adding a deployment gate.

- Publish test builds without automatic production promotion, keep partner signing disabled, and unconditionally skip hosted migrations in TEST artifacts.

- Partner release browser checks now ride through page reloads and fast navigation updates without aborting, so application-state verification stays reliable.

- Check French Passport explanations, navigation labels, and support routing across guest and signed-in roles to catch response regressions.

- Patch connector validation and rich-text processing dependencies, and test their compatibility before release.

- Patch compatible application and tooling dependencies to reduce remote execution and denial-of-service exposure.
- Include public verification routes in typed lint checks so release validation covers their code.
- Remove numeric price examples from billing comments so release validation checks pass.
- Run ChatGPT account-linking and connector regression checks against disposable PostgreSQL with isolated credentials in local validation and CI.
- Provide submission source assets and publisher metadata for reproducible UseClevr upload packages.
- Check submission publisher names, public-client authentication, and listing URLs locally before packaging.

- Serve a public domain verification response so OpenAI can verify the UseClevr app and connector hosts.

- Add a hermetic test-schema bootstrap for the Risk ClevrSync parity suite so the bare CI PostgreSQL database provisions only the relations that suite exercises, keeping local runs no-op.
- Add Stripe market-price checkout regression tests that reproduce and block the UK GBP price-mismatch checkout failure and pin Pro UK Monthly to £35.
- Add a Stripe market price audit script that compares configured market Price IDs against the approved currency, amount, and billing interval matrix.

### Added

- Add a data source selector to Retail so connected Square accounts and uploaded retail datasets are analyzed through the same dashboard, one selected source at a time.
- Show synchronized Square catalog, stock levels, and sync context in Retail, with clear "no sales data yet" states for revenue, trends, top sellers, dead stock, and profit instead of inferred results.
- Refresh Retail analytics after Square Sync now without a manual page reload.

### Removed

- Remove the OneDrive and SharePoint ClevrSync connectors so ClevrSync offers Google Sheets only.

### Fixed

- Usy now answers questions about supported connectors, OneDrive, SharePoint, Excel uploads, and Google Sheets directly instead of opening the contact request flow.

### Changed

- Make Accountancy the financial overview hub: financial overview, tax context, reporting, and compliance tools stay here while uploads, the bookkeeping package, and the review workflow live in Pre-bookkeeping.
- Detect the upload format from the file you select or drop so valid CSV, Excel, PDF, and scan files upload correctly from any format tab.
- Check what every uploaded file really is before opening it: files whose contents do not match the document format in their filename are blocked with a clear message, so disguised HTML phishing files cannot enter uploads, Accountancy, Pre-bookkeeping, ClevrSync, or AI analysis.
- Protect exported spreadsheet and report files from formula injection so data copied from your uploads cannot execute formulas when you open the export in Excel.

### Added

- Add a native Google Sheets picker to ClevrSync: after connecting, your accessible spreadsheets load automatically with search and pagination so you choose a sheet, pick a worksheet, and analyze without copying a URL, while manual URL entry stays available as a fallback.
- Add a "Why is this Critical? How was this calculated?" breakdown to every triggered Risk Intelligence rule so each finding explains what happened, the measured value against its baseline, the compared periods, the crossed threshold with all severity bands, how the score and category score were produced, and the suggested investigation.
- Add score transparency to Risk Intelligence so each category card and the overall score show their exact weighted-average formula and severity bands.
- Add automatic referral tracking: referral links record clicks on their own, signups are confirmed automatically when a new account verifies its email, and paid referrals are confirmed automatically from the completed subscription payment — no manual recording anywhere.
- Add referral reward payments through the central credit balance: each verified referred signup grants 5 AI credits and each referred paid customer grants 25 credits, each granted exactly once per referred account.
- Add superadmin referral correction tooling so invalid or fraudulent referral rewards can be inspected and reversed with a recorded reason while normal users keep read-only referral performance.
- Add a guided contact flow to the assistant: after picking a team, it asks for the request first through a dedicated message field with a live 0/500 character counter (10–500 characters) before collecting name and reply email, and signed-in users get their contact details prefilled from their account.
- Add trend trust to dashboards: a chart is called a trend only when uploaded data contains at least two distinct valid periods, a single observation now renders as a metric snapshot that says time-series data is insufficient, and a metric that cannot be calculated says it is unavailable and why.
- Add short explanations under the Business Health Score, its analysis confidence, the Workspace Health Score, and the Business Balanced Scorecard overall score so each score shows what it measures and no two scores imply they are the same calculation.
- Add one authoritative credit pricing table so every credit action shows and charges the same amount: dataset uploads with their standard analysis cost 10 credits, AI Analyst messages cost 1 credit, report generation and regeneration cost 3 credits, forecasts cost 3 credits, profitability analysis costs 15 credits, and downloading an existing report stays free.
- Add internal per-request AI token tracking so Gemini input, output, and thinking tokens are recorded for unit-economics analysis without changing customer credit prices.

### Changed

- Restructure the expanded Risk Intelligence finding so it opens with what happened, why the severity applies, and the recommended investigation, while the exact scoring formulas move behind a secondary "Technical calculation details" disclosure.

### Fixed

- Show Cost, Profit, and Profit Margin KPIs on e-commerce dashboards and reports whenever uploaded data contains cost or profit fields, and stop recommending product-cost data that is already present.
- Fix Google Sheets connections so finishing Google consent returns you to the app address you connected from instead of an unreachable internal server address.
- Fix Risk Intelligence rule details so the internal ranking value appears as a labeled weighted contribution to the category score (rule score × rule importance) instead of a bare "Impact" number.
- Fix the Dataset Analyzer world map so datasets with a country column always show their mapped locations: the map, the region rankings, and the dashboard now resolve geography from one shared location resolver, and the map only shows profit when the uploaded data carries a real profit field.
- Fix Dataset Analyzer profit labeling so the displayed profit names its exact definition (dataset profit field, profit after recognized costs, or an estimate), the dataset's own profit field is used as the source when present, and profile-adjusted profit stays a separately labeled Business Profile calculation.
- Fix analysis date detection so order identifiers, invoice numbers, and decimal values no longer pass as dates, growth and date ranges now derive only from genuine calendar columns, and refund amounts, payout fields, and marketplace GMV no longer count as revenue.
- Fix the Dataset Analyzer executive summary so its numbers come from the same resolved KPIs as the metric cards instead of a parallel estimate.

- Fix the dashboard World Map so its revenue, orders, and customer totals aggregate the same dataset rows as the KPI cards instead of only the rows inside the default 30-day window.
- Fix the dashboard World Map so a country shows "N/A" for orders and customers when the uploaded data has no order or customer fields, and unavailable metrics no longer display as 0.
- Fix the World Map totals and metric tabs so totals report "N/A" and metric tabs disable when no mapped country carries a measured value, keeping missing data separate from measured zero activity.
- Fix Risk Intelligence so one dataset with a broken or missing created/updated timestamp can no longer crash the whole workspace before a dataset is selected; invalid timestamps render safely as unavailable while the dataset stays selectable.
- Fix Risk Intelligence so investor portfolio datasets score from portfolio concentration and runway evidence instead of claiming a critical revenue decline from investment amounts, valuations, or portfolio annual revenue, and investment dates validate as dates instead of reporting bogus invalid-date percentages.
- Fix dataset classification for Risk Intelligence so each rule runs only for its matching business type (retail, ecommerce, SaaS, profitability, accountancy, investor portfolio, or generic business) with semantically confirmed columns, and unsupported rules show as not applicable instead of shaping the score.
- Fix date validation so upload analysis, KPI calculations, and Risk Intelligence share one date parser, keeping identifiers, bare numbers, and mixed date formats from being silently read as calendar dates.
- Fix overall Risk Intelligence scores so they aggregate only rules that can genuinely execute, exclude unavailable metrics from both sides of the score, and stay deterministic across recalculations.

- Fix assistant contact requests so the team receives the exact typed request instead of a fragment cut off at common words like "about" or shortened to a 120-character excerpt.
- Fix assistant contact submissions so a confirmed request reaches the team again instead of reporting the handoff as unconfigured, repeated confirmations of the same request submit only once, and a failed submission keeps the request ready to retry.
- Fix the Referral Center so Clicks, Signups, Paid Users, and Credits Earned always reproduce from real referral history, reversed rewards stop counting, and sharing or copying your link never inflates the numbers.
- Fix referral rewards so self-referrals, repeated signups, replayed confirmations, and referral-code takeover can never earn credits.
- Fix Retail uploads so a completed Retail upload with its analysis consumes the same 10 credits as every other upload, a rejected upload can no longer continue as a free analysis, and the credit balance refreshes immediately.
- Fix Accountancy and Pre-bookkeeping uploads so valid CSV and Excel files are accepted again instead of being rejected with "Please upload a valid csv file".
- Fix Accountancy and Pre-bookkeeping uploads so both the structured CSV/Excel area and the document (PDF/receipt) area reserve, finalize, and release credits through the same central credit engine — each upload costs the standard 10 credits once, failed uploads release the reservation, and duplicate files stay free.
- Fix the dashboard Upload History card so CSV, Excel, Google Sheets, Snowflake, API, ClevrSync, and document counts describe all datasets in the workspace with their real upload source, and the row total and dataset count share that same workspace scope.
- Fix dataset records so every new upload stores how it entered UseClevr, existing datasets keep a source derived only from provable stored metadata, and unprovable origins show as Other/Unknown instead of a guessed type.
- Fix dataset classification so Accountancy and Pre-bookkeeping datasets keep their Accountancy labels on the dashboard instead of appearing as Generic.
- Fix Forecast Confidence so datasets without a usable time axis show no value instead of implying forecast support, and the score requires genuine multi-observation time-series data rather than a date-named column alone.

- Fix credit displays so the sidebar card, the top subscription indicator, and the Reports & Downloads page always show the same authoritative available balance instead of contradictory legacy counts like "84 / 79 analyses used this month".
- Fix dataset re-analysis so it charges the real 10-credit standard analysis instead of a 1-credit stub.
- Fix AI Assistant analytical questions so they reserve, finalize, and release credits exactly like every other AI request instead of running free.
- Fix report regeneration pricing so regenerating a report costs the same 3 credits as the first generation.
- Fix credit finalization so retrying an already-settled operation returns the original charge instead of erroring or double-charging.
- Fix failed uploads and AI actions so reserved credits are always released and unsuccessful operations never charge customers.

### Changed

- Change the Referral Center panel that offered manual "Record signup" and "Record paid" actions into a note that referral tracking is automatic.
- Change uploads so the file upload and its standard initial analysis form one 10-credit action instead of a separate 1-credit upload charge, and failed processing releases the full reservation.

### Added

- Add an out-of-credits dialog to AI actions that shows the exact usable credit balance and the right next step: paid plans open Add Credits and Free plans get Upgrade to Pro or Business because Free cannot purchase top-ups.
- Add subscription state machine that pre-checks Stripe subscription status before cancel/resume actions to prevent HTTP 500 errors when subscription is already canceled, and reconciles database to Free tier when subscription is missing or not entitled.
- Add an Add Credits button to the Pro and Business plan sidebar card so customers can open the credit top-up purchase section directly from the sidebar.
- Add plan-based credit top-up availability so credit top-ups can be purchased and used only on Pro and Business plans, while Free accounts keep their previously purchased credits stored until they upgrade again.
- Add billing and credit knowledge to the in-app assistant so it explains plan gating, credit consumption order, cancellation windows, and refund handling exactly as the billing system applies them, consistently in every supported language.
- Add a Subscription Invoices section to the Billing page that lists Stripe subscription payments with their refund state, so a refunded plan payment shows as Refunded while credit top-ups stay listed separately.
- Add an Upgrade to Pro action on the Free sidebar card so customers with exhausted credits see the purchase path for additional credits.

### Fixed

- Fix credit consumption for downgraded accounts so purchased credits work on the Free plan until customers spend them, while only Pro and Business plans buy new top-ups.
- Fix dataset limits so every customer counts only their own uploaded datasets; other accounts' datasets, including the Superadmin account's, no longer block plan limits or inflate dataset usage.
- Fix the Billing page so purchase records show only customer-relevant details and internal payment processor references stay out of the customer view.
- Fix credit purchases so purchased credits always land on the paying customer's account: Stripe checkout metadata and webhook processing can no longer redirect a payment to another account, duplicate payments stay credit-neutral, and credit purchase emails reach the buyer instead of failing.
- Fix subscription activation so a Stripe payment is matched to the customer who paid through their trusted user reference first, never by whichever account shares a matching email, so subscriptions can no longer land on the wrong account.
- Fix Profitability report generation so the Generate Report buttons on the Profitability Analysis page and the Profitability Dashboard deliver the Profitability & P&L report to Reports & Downloads, repeated clicks reuse the stored report without duplicate charges, and failed generations show the cause instead of a generic error.
- Fix Pro and Business paid-plan credit accounts so uploads work again: monthly included credits are granted reliably, customers stuck with an empty credit account are credited automatically on their next action, and uploads no longer stop with a wrong "credits available" message.
- Fix monthly credit accounting so paid-plan plan changes, monthly resets, and per-usage debits record correctly in the billing ledger.

### Changed

- Update ClevrSync PremiumLock messaging to clarify that Google Sheets connector requires Pro or Business, and that Free users can upload CSV and XLSX files directly through the Datasets page.

- Add Google Sheets as a ClevrSync data connection so users can connect a Google account, select a spreadsheet and worksheet, preview data, and sync it into UseClevr datasets through the existing upload and analytics flow.
- Add Usy secretariat answers and confirmed contact handoff so users get product guidance, safe AI Assistant routing, and department contact requests without exposing internal details.
- Add OAuth 2.1 account linking for ChatGPT connections so users grant scoped UseClevr dataset access before ChatGPT can call their datasets.
- Add a ChatGPT connection that lets authenticated users list, upload, and analyze their own UseClevr datasets through the existing business intelligence workflow.
- Add an authoritative business semantics layer so dashboards, AI answers, and generated reports use evidence-backed metric permissions, ambiguity warnings, source lineage, and domain isolation before presenting business KPIs.
- Add schema-flexible SaaS analysis so subscription snapshots, transactional SaaS data, customer cohorts, SaaS financials, and hybrid startup datasets receive relevant metrics and report sections from detected fields.
- Add Marketplace startup profile end-to-end with GMV, platform revenue, take rate, seller payout, refunds, buyer/seller intelligence, category and geography performance, balanced scorecard, PDF sections, dashboard command center metrics, and dataset-aware report profile routing.
- Add dataset-aware executive report profiles so standard generated reports select retail, e-commerce, SaaS, marketplace, investor, consulting, services, generic, profitability, or ledger framing and retail reports prioritize sales, margin, inventory, product, category, supplier, and reorder actions.
- Add Generate Report to the Executive Daily Health dashboard header so users can create the active dataset report beside the full daily brief action.
- Add yearly billing selection for Pro and Business so customers can review monthly or yearly paid plans by market before Stripe Checkout opens.
- Add Eclipse Mode for AI sessions so users can minimize UseClevr retention of AI conversation content while billing, security, provider routing, and dataset isolation continue to work.
- Add fast bulk dataset management in Risk Intelligence and the Dataset Library so users can select many uploaded datasets, delete them with one confirmation, retry failed deletions, and keep the active dataset state valid.
- Add consistent Local AI beta labeling across AI mode selection, helper setup, provider settings, and Hybrid AI chats so users separate product maturity from connection status.
- Strengthen AI transparency disclosures across legal pages and chat interfaces so users understand AI-assisted outputs, deterministic calculations, dataset ownership, and verification responsibilities.
- Add a persistent AI accuracy disclosure under UseClevr chat composers so users verify important business and financial information before making decisions.
- Add Risk Intelligence dataset deletion controls so users can remove a selected dataset with confirmation while other uploaded datasets remain available.
- Add one-time credit top-up payment reconciliation for Stripe and Square: verified provider webhooks issue credits, trusted server-side package config prevents tampering, DB-level unique constraints prevent duplicate credit grants.
- Add CreditTopUp table with unique indexes on (provider, providerPaymentId) and (provider, providerEventId) for webhook idempotency.
- Add credit package configuration reading Stripe price IDs and Square catalog IDs from environment variables.
- Add authenticated `/api/checkout/credit-topup` endpoint for creating payment-mode Stripe checkout sessions with `mode: "payment"`.
- Add `/api/webhooks/square/route.ts` for Square payment webhook verification and credit top-up processing.
- Add `/api/billing/topup-history` endpoint for authenticated top-up history retrieval.
- Add credit top-up reconciliation engine that detects payments without ledger entries, ledger entries without payments, duplicate mappings, and amount/currency mismatches.
- Add Billing & Usage page section showing credit packages, top-up history, payment reference, and "Payment received — credits are being confirmed" pending state.
- Add comprehensive webhook verification tests with 24 automated checks.
- Add configurable auto-review confidence threshold with bulk actions for reviewing high-confidence, selected, filtered, or all transactions.
- Add smart review filters and dashboard summary showing auto-reviewed count, needs-review count, duplicate count, missing VAT count, and overall confidence percentage.
- Restore billing integration layer so users can review billing usage, transaction ledger, purchase history, spending limits, credit previews, and admin reconciliation traces through dedicated routes and settings pages.
- Add billing integrity hardening so credit deductions remain atomic under concurrency, spending limits are enforced server-side across all billable routes, purchase traces follow FIFO attribution, and reconciliation excludes pending reservations.

### Fixed

- Fix Usy Secretariat replies so supported-language questions keep their language, dataset analysis requests route to AI Assistant, restricted requests receive explicit refusals, and contact handoffs wait for confirmation.
- Fix sign-up and sign-in verification code delivery on production so new users and the superadmin receive their 6-digit email codes without a blocking Resend domain pre-check or message-id requirement.
- Fix ChatGPT account-linking deployment compatibility so OAuth discovery can publish through the normal release workflow while dataset analysis stays source-backed.
- Fix ChatGPT account linking prompts so authentication and scope failures return the MCP challenge metadata ChatGPT requires to start OAuth.
- Fix dashboard dataset switching so the Executive Dashboard and Executive Daily Health use the selected dataset context while compatible files stay grouped.
- Fix Dataset Library dashboard openings so the clicked dataset stays selected across routing, dashboard metrics, semantic profiles, generated reports, and AI activity.
- Fix dependency security remediation so CI audit enforcement clears patched transitive findings while tracking only current unavoidable residual advisories.
- Fix public pricing and shared page chrome so translated price text, mobile navigation, CTA buttons, footer links, and the Usy assistant stay inside phone, tablet, and desktop viewports.
- Fix Investor Portfolio Balanced Scorecard growth scoring so company growth-rate fields count as source portfolio evidence without treating investment dates as growth trend periods.
- Fix Investor Portfolio reports, dashboards, and AI Assistant answers so portfolio revenue, valuation, growth, burn, runway, and investment timing use Investor-specific semantics without SaaS sections or incompatible revenue trends.
- Fix Marketplace AI Assistant and selected-dataset metric answers so standard uploads with Marketplace evidence route GMV totals, trends, buyer rankings, seller rankings, and missing inventory evidence through marketplace-specific labels and calculations.
- Fix SaaS AI Assistant churn handling so explicit churn indicators drive active-customer counts, churn signals, Churned MRR evidence checks, and net movement completeness.
- Fix SaaS AI Assistant intent execution so churn, MRR, ARR, movement, customer, plan, and account questions return deterministic answers before generic capability summaries.
- Fix SaaS AI Assistant suggestions so MRR movement datasets show only semantic-capability questions that answer directly without cloud provider availability.
- Fix AI Assistant Human Control editing so users review long responses in a multiline dialog, save only confirmed edits, and keep drafted text visible when saving fails.
- Fix Dataset AI Assistant retail and inventory suggestions so shown stock, reorder, dead-stock, margin, supplier, and inventory-value questions have deterministic answer paths and do not fail when cloud providers are unavailable.
- Fix production sign-up so new accounts create their profile and receive the 6-digit verification code on the app domain.
- Fix sign-up and sign-in verification code delivery on production so new users and the superadmin receive their 6-digit email codes through the same working email-send path as the test app.
- Fix production superadmin verification so the official admin account follows the same password-verified 6-digit email flow as the working test app and logs safe delivery diagnostics for real login and resend requests.
- Fix verification email delivery handling so production never treats console delivery or ambiguous Resend responses as a sent login code.
- Fix production superadmin sign-in so the official built-in admin account can authenticate on the app domain while redirects stay on the active configured host.
- Fix SaaS MRR movement workbooks so Excel date values keep the correct latest month and movement reports omit unsupported churn-rate metrics.
- Fix SaaS MRR movement uploads so dashboards and reports use SaaS MRR, ARR, active-customer, and movement metrics instead of e-commerce order cards.
- Fix SaaS Executive Report summaries so valid subscription metrics do not request generic profitability fields when SaaS-specific analysis is available.
- Fix mobile homepage loading so repeat visits and PageSpeed checks receive cached public content and the above-the-fold AI demo paints without delayed carousel frames replacing the first render.
- Fix SaaS Executive Reports so Reporting Period displays the recognized source period range when SaaS trend periods are available.
- Fix SaaS Executive Reports so customer snapshots, new-customer counts, churned-customer counts, and source churn rates use same-period SaaS semantics without requiring optional segmentation data.
- Fix dashboard report generation so SaaS, Profitability, and standard business reports complete, appear in Downloads, and open PDF downloads immediately.
- Fix dashboard profitability report generation so users with available report credits can create and download reports from the dashboard.
- Fix the What You're Missing insight-flow cards so long step headings stay inside their cards on desktop, tablet, and mobile screens.
- Fix SaaS and startup dataset analysis so standard uploads preserve plan, users, price per user, revenue, cost, profit, startup stage, company, country, and date semantics while avoiding unsupported retail and recurring-revenue KPIs.
- Fix production page rendering by rolling back Payload CMS from 3.88.0 to 3.85.1 because the 3.88.0 update caused HTTP 500 on all app pages in test.useclevr.com while `/api/health` remained healthy.
- Fix framework dependencies so production routing, uploads, dashboards, reports, billing, and authentication use the patched Next.js release.
- Fix authentication dependencies so email-password sessions use the patched Auth.js beta release without changing the login architecture.
- Fix production browser hardening so app responses send security headers, a restrictive CSP, HTTPS-only HSTS, and no global wildcard CORS.
- Fix chat, analysis, SQL, and email-verification diagnostics so logs keep useful metadata without recording complete user messages, dataset rows, SQL result data, verification codes, or authentication secrets.
- Fix credit top-up checkout so supplied workspace identifiers must belong to the authenticated user's accessible workspaces before payment metadata is created.
- Fix the external Public AI API so production requests return a generic 404 until launch-ready key storage, permissions, limits, abuse controls, and audit logging are implemented.
- Fix Standard CSV and Excel uploads so oversized, unsupported, malformed, macro-enabled, empty, or over-limit files fail closed before parser-heavy processing.
- Fix ordinary Dataset and Report access so customer-data routes require the authenticated owner even when the session has admin or superadmin role metadata.
- Fix Profitability results so the rich analytics dashboard renders after async processing and page refresh with canonical operating profit and margin values.
- Fix paired Profitability result actions so two-input analyses omit single-dataset navigation while keeping Profitability and report actions.
- Fix Profitability refresh routing so active parent analyses outrank child dataset identifiers and report generation uses the parent analysis.
- Fix Generate Profitability Analysis so revenue and expense uploads open one persisted parent analysis with two traceable source inputs and combined source-row context.
- Fix paired Profitability dashboards so the command center, KPI cards, Daily Health, Balanced Scorecard, recommendations, and upload history keep Profitability context after async processing, refresh, navigation, and tab changes.
- Fix paired Profitability reports so revenue plus complete operating-expense uploads derive operating profit and margin, partial expense inputs do not derive operating profit, full source reporting periods display correctly, and COGS, gross profitability, interest, tax, and net profitability stay unavailable when their source inputs are absent.
- Fix Retail Executive Reports so current stock, reorder status, inventory value, and stock by category use latest store-product inventory snapshots while sales and margin metrics use transaction rows.
- Fix Generic Business report executive summaries so available gross profit and gross margin are stated separately from unavailable operating and net profitability inputs.
- Fix Generic Business reports so invoice IDs provide transaction counts and AOV, exact cost fields provide cost totals, and explicit profit fields provide profit and margin without net-profit labeling.
- Fix Investor Portfolio reports so Total Invested sums invested amount fields, Aggregate Company Valuations sums latest valuation fields, and ownership uses an average.
- Fix Accountancy Ledger report routing so standard uploads with debit, credit, and account or journal columns show ledger totals and keep P&L metrics unavailable when revenue and account classification are missing.
- Fix generated PDF Results Summary findings so executive summaries prioritize business risks, opportunities, segment performance, and operational signals over parser metadata.
- Fix generated PDF reports so section headings stay with meaningful following content instead of rendering alone at page bottoms.
- Fix the main Dashboard so active Standard Upload datasets use the same detected business profile and semantic metrics as generated reports, including SaaS and E-Commerce dashboards.
- Fix SaaS Executive Reports so MRR, ARR, customer, churn, unit-economics, plan, geography, cash, runway, and SaaS trend metrics drive the report when SaaS fields are available.
- Fix generated PDF reports so shared pagination keeps tables, KPI blocks, charts, recommendations, provenance, and narrative sections inside footer-safe page bounds with repeated table headers on continuation pages.
- Fix E-commerce Return Rate so normalized returned statuses count at order level, negative or unknown status text stays out of returned orders, duplicate order line items count once, and unsupported return status values display as unavailable.
- Fix E-commerce Performance Reports so shipping cost displays separately from COGS, product category stays out of expense analysis, operational metrics use order, customer, product, return, channel, and geography fields, and unsupported gross margin displays as unavailable.
- Fix Retail Average Order Value so report downloads regenerate stale row-count PDFs, generated reports require denominator provenance, and dataset chat refuses AOV when no reliable order identifier exists.
- Fix Retail Executive Reports so category gross margin reconciles revenue, COGS, and gross profit from category totals, and Average Order Value appears only when reliable order semantics exist.
- Fix Executive BI reports so row counts, KPI calculations, executive summaries, trend analysis, cost intelligence, and provenance use the same full-row dataset and semantic field mapping.
- Fix report regeneration so legacy idempotent report replays without current diagnostics or semantic context are rebuilt instead of serving stale PDFs.
- Fix CSV and Excel upload validation so temporary spreadsheet lock files are rejected before parsing or dataset creation.
- Fix Standard Upload success actions so users see Open in Dashboard as the primary action and Upload Another File as the secondary action without a separate dataset-detail button.
- Fix Executive BI report accuracy so generated PDFs classify financial metrics as source values, valid derived values, or unavailable values and use only the selected server-loaded dataset.
- Fix dashboard empty states so deleted datasets no longer feed current scores, confidence, priorities, recommendations, KPI trends, reports, or Daily Health briefs.
- Fix Executive BI reports so missing financial fields stay unavailable, profit metrics require explicit or complete source inputs, and recommendations stay grounded in the selected dataset.
- Fix report generation telemetry so dashboard reports keep customer-safe errors and complete after credit handling when non-critical telemetry logging fails.
- Fix Generate Report visibility in the Executive Daily Health header so the default dashboard uses its latest reportable dataset when no dataset is explicitly selected.
- Remove the non-functional View rows action from Dataset Library rows so users see only the working dashboard or module destination.
- Show Free as the only no-cost customer plan with $0/€0 pricing, no checkout prompt, and included credits.
- Fix bulk dataset deletion so large selections use a verified bulk request, return confirmed delete counts, clean dataset-scoped records, and do not reappear after refresh.
- Fix selected-dataset isolation so Risk Intelligence and Dataset AI Assistant use the active dataset only and clear stale dataset context when the active dataset changes.
- Fix AI Analyst unusual transaction answers so standard and pre-bookkeeping datasets use statistical outlier evidence, largest-transaction questions stay separate, and answers avoid unsupported suspicious or fraud language.
- Fix AI Analyst expense answers so sales-only and generic amount datasets refuse unsupported expense calculations, explain missing expense evidence, and keep valid COGS or classified expense analysis working.
- Harden credit billing by restricting direct credit purchases to admin-only access, enforcing verified provider webhooks as the source of truth for payment credits.
- Fix spending limits so daily, weekly, monthly purchased, and per-operation caps are actually enforced on analyze, chat, report generation, dataset upload, and accountancy upload entry points.
- Fix purchase trace accuracy so FIFO chronological attribution correctly links usage debits to the originating credit purchase instead of matching all subsequent debits.
- Fix ledger reconciliation so expected balances exclude pending reservations and match stored account balances exactly.
- Add comprehensive billing integrity verification with 25 automated checks covering atomic debit protection, idempotency, reserve/settle/release flow, admin entitlement, workspace isolation, and module enforcement.
- Fix Accountancy upload error handling so non-CSV uploads (PDF, receipts, images, Excel, bank exports) no longer surface as generic `UNEXPECTED_ACCOUNTANCY_UPLOAD_ERROR` when credit engine calls or categorization throw; credit reservation, finalization, and release failures now convert to staged structured errors.
- Accept `image/heic` receipts and invoices with the `image/heic` MIME type and `.heic` extension alongside JPEG, PNG, and WebP.

### Dev

- Harden credit top-up webhooks so Stripe payments resolve credit packages only through the package's trusted Stripe Price mapping, never from payment amount or currency alone, while localized Adaptive Pricing charges through the package's own verified Price keep granting the exact package credits.
- Patch source dependency audit inputs so validation passes with only the approved residual advisories.
- Patch dependency audit validation so beta source checks use a fixed URI parser without allowing unapproved high-severity findings.
- Add a dedicated ESLint TypeScript project for JavaScript and MJS scripts so the pre-push lint gate parses root repro scripts without weakening lint rules.
- Document Payload 3.85.1 residual security risk with approved advisory allowlist so CI tracks the exact blocked undici and image-size transitive HIGH findings without suppressing new vulnerabilities.
- Pin CI workflow actions to immutable upstream commits and run the existing moderate-threshold dependency audit in source validation.
- Centralize Free plan price labels through the shared billing formatter so pricing validation blocks hardcoded euro amounts in UI files.

### Fixed

- Fix Railway Alpine runtime sharp loading so app and test deployments use the matching linuxmusl-x64 platform packages for sharp 0.35.3 instead of the stale 0.34.5 musl binary.
- Add intelligent Accounting AI VAT workflow so Business Profile tax settings drive explainable VAT predictions, exception review, scoped corrections, bulk assignment, and export-ready VAT audit details.
- Fix Risk Intelligence dataset query so superadmin and all-dataset roles do not pass undefined SQL expressions to the drizzle `and` clause.
- Fix Retail upload success actions so users continue to Retail analysis or upload another file without opening an unavailable dataset page.
- Fix type validation so Next.js route declarations generate before TypeScript checks run in clean worktrees.
- Fix upload-credit limit messaging so upload screens, notices, APIs, and Usy explain that successful uploads permanently consume credits and dataset deletion does not restore them.
- Fix Accountancy upload credits so CSV, Excel, PDF, receipt, invoice, and bank-export uploads stop when included upload credits are used.
- Fix Accountancy loading so first-time or incomplete workspaces show an empty state instead of failing the page.
- Fix Railway predeploy schema sync so the upload-credit backfill conflict target matches the Credit Ledger idempotency-key unique index.
- Fix Accountancy Business Profile loading so Business, Accountancy, Tax, Compliance, and Reporting read the same current-tenant profile source and load failures no longer claim the profile is incomplete.
- Fix Free upload credits so deleting datasets no longer restores consumed credits during the billing period.
- Fix Retail Square OAuth routing so Connect, callback, token exchange, and return redirects stay on the deployed app host instead of sending users to an unserved apex route.
- Fix Retail Square Connect so OAuth starts through the server redirect flow and production uses the canonical Square callback URL.
- Fix AI Governance fresh-install rendering by applying its provider, audit, trace, and override table dependencies before the workspace reads governance data.
- Fix Pre-bookkeeping exports so users choose filtered, reviewed, or all transactions and CSV or Excel downloads contain the exact selected row count.
- Fix AI Governance rendering so empty or not-yet-migrated governance data shows safe default cards instead of crashing the workspace.
- Fix Risk Intelligence dataset scoping so Accountancy and Pre-bookkeeping risk views use only the selected module dataset and hide stale test entries.
- Fix Pre-bookkeeping accountant exports and AI Assistant answers so reviewed transactions download in supported accounting formats and provider failures return grounded bookkeeping analysis.
- Fix Pre-bookkeeping text invoice PDF processing so extracted supplier, invoice, date, currency, subtotal, VAT, total, and line-item data becomes a reviewable bookkeeping row.
- Fix Accountancy review formatting so missing category, supplier, description, duplicate, or API response fields show fallbacks instead of crashing.
- Fix Accountancy review dashboards so CSV, Excel, processing, failed, empty, and legacy datasets receive safe review summary defaults instead of crashing on missing review data.
- Fix Accountancy, Tax, Compliance, and Reporting Business Profile context so each module reads the same saved setup object as the Business Profile wizard.
- Add Pre-bookkeeping AI review so categorized ledgers get summary recommendations, review queues, editable suggestions, VAT and duplicate review, reviewed-only exports, learning rules, and audit history.
- Complete Pre-bookkeeping post-upload review by categorizing transactions, showing bookkeeping totals, warnings, duplicate signals, and review/export/AI actions after successful uploads.
- Fix Accountancy Excel uploads so formatted workbooks, multi-sheet exports, and generic tabular sheets are detected with detailed worksheet rejection reasons.
- Fix Accountancy Business Profile context so tax country, currency, fiscal year, VAT or sales tax, payroll, and fixed costs display from the saved Business Profile values.
- Fix Business Profile loading for built-in dashboard accounts so Accountancy can fetch the saved profile instead of showing a load failure.
- Fix Accountancy Business Profile context to read the same saved Business Profile source as the Business page.
- Log Accountancy Business Profile load diagnostics with authenticated user, organization, response status, response shape, query stage, and stack traces so deployed failures expose the real backend cause.
- Show Accountancy Business Profile load failures as a real error state and add a temporary runtime diagnostic panel for verifying deployed profile data.
- Fix Accountancy and Pre-bookkeeping uploads so CSV, Excel, PDF, receipts, invoices, and bank exports use type-specific validation, processing, document storage, staged errors, and retry-safe dataset saving.

### Changed

- Redesign Executive BI PDF reports as structured corporate documents with cover metadata, financial tables, cost requirements, scorecard context, recommendations, provenance, and discreet UseClevr branding.
- Elevate the global interface design system with calmer navy surfaces, softer cyan and lilac accents, premium cards, refined buttons, smoother form focus states, polished tables, dialogs, tabs, selects, and scrollbars.
- Transform the public News page into a What You're Missing storytelling experience that shows how UseClevr reveals hidden relationships, risks, and actions inside sample business metrics.
- Refine the Usy assistant launcher into a circular avatar with a calm glow and hover invitation so the help entry point feels cleaner and less distracting.
- Enlarge the login page AI Analyst demo so the product preview, chart, workflow cards, and use-case selectors better communicate UseClevr's business intelligence value on desktop.
- Balance AI Governance provider cards so status icons, labels, metrics, and badges stay evenly spaced across desktop, tablet, and mobile layouts.
- Improve Pre-bookkeeping transaction review scrolling so the table scrolls independently inside a fixed-height container and users do not need to reach the bottom of the page to access hidden columns.
- Strengthen Dataset Intelligence so marketplace uploads produce role-specific KPIs, dashboard widgets, source disclosure, and customer or merchant semantics from the uploaded data.
- Route dataset-aware AI Analyst metric questions through intent classification and deterministic metric resolution so supported order, buyer, seller, margin, and risk questions answer the requested metric or explain missing data.
- Polish AI Governance spacing, status hierarchy, compact metrics, readiness visualization, control cards, and sidebar density so the module feels sharper on desktop and tablet.
- Redesign AI Governance with compact readiness cards, segmented navigation, report center states, useful empty states, and a grouped AI sidebar section so governance review feels production-ready.
- Add AI Governance so users can review AI transparency, provider health, model metadata, audit activity, privacy posture, human oversight, policies, compliance readiness, feedback, and governance reports from one workspace module.
- Route Dataset AI metric questions through intent classification and deterministic metric resolution so average order value, order counts, customer rankings, margin questions, risks, trends, forecasts, and comparisons answer the requested metric or explain the missing data instead of returning a generic revenue summary.
- Add the Business Intelligence universal forecast and scenario engine so datasets receive explainable business forecasts, confidence intervals, scenario comparisons, uncertainty warnings, statistics, plugin registration, and future forecasting extension points from EDIE, KPI, insight, and recommendation profiles.
- Add the Business Intelligence universal recommendation engine so datasets receive evidence-backed business actions, priority scoring, implementation difficulty and benefit estimates, dependency mapping, duplicate and conflict detection, statistics, plugin registration, and future recommendation extension points from EDIE, KPI, and insight profiles.
- Add the Business Intelligence universal insight generation engine so datasets receive evidence-backed business insights, priority scoring, duplicate and overlap detection, grouped insight profiles, statistics, plugin registration, and future insight extension points from EDIE and KPI profiles.
- Add the Business Intelligence universal dashboard composer so datasets receive generated dashboard sections, widget selections, responsive layout metadata, confidence evidence, missing-data warnings, statistics, plugin registration, and future dashboard extension points from EDIE and KPI profiles.
- Add the Business Intelligence universal KPI discovery engine so datasets receive relevant KPI candidates, availability status, missing-data guidance, dependency graphs, category coverage, confidence evidence, plugin registration, and profile statistics from EDIE outputs.
- Add the Enterprise Dataset Intelligence business maturity engine so datasets receive growth-stage, complexity, readiness, health, maturity dimension, confidence, evidence, and statistics profiles without business-model classification.
- Add the Enterprise Dataset Intelligence relationship engine so detected entities receive key profiles, cardinality, explainable relationship profiles, graph output, relationship statistics, quality scores, and graph export metadata.
- Add the Enterprise Dataset Intelligence entity scanner so structured datasets receive registry-driven business entity profiles, pattern matches, cross-column validation, duplicate candidates, statistics, quality scores, and scanner logs.
- Add the Enterprise Dataset Intelligence semantic scanner so structured dataset columns receive configurable multilingual business meanings, confidence evidence, unknown-field review flags, semantic coverage, quality scores, and cache-backed scanner profiles.
- Add the Enterprise Dataset Intelligence universal structure scanner so CSV and Excel files receive physical structure profiles, worksheet profiles, column type profiles, data-region detection, health reports, fingerprints, and scanner logs.
- Add Enterprise Dataset Intelligence orchestration foundation so future dataset scanners run through registered, ordered, observable, retryable, and failure-tolerant pipeline execution.
- Add Dataset Intelligence Engine semantics so uploaded datasets receive confidence-scored business field meanings, detected relationships, model-aware KPIs, dynamic dashboard metadata, and richer AI context.
- Route dataset-aware AI Assistant KPI questions through a semantic analytical intent layer so supported financial questions return deterministic direct results and unsupported suggestions stay hidden.
- Group AI Assistant declining sales segment results by business dimension with concise summaries, top declines, expandable sections, and contained responsive tables.
- Fix AI Providers access for the official superadmin account so provider limits, setup controls, mode switching, and backend BYOK actions use the same unlimited entitlement as the global subscription display.
- Add Risk Intelligence for supported uploaded datasets with server-calculated risk scores, category summaries, severity counts, prioritized recommendations, source links, and Hybrid AI Lite access control so users can see traceable business-risk signals without enterprise compliance workflows.
- Add production-ready BYOK AI provider controls with encrypted keys, provider priority routing, explicit Automatic, Local, BYOK, and UseClevr Cloud modes, connection testing, SSRF protection, and metadata-only usage auditing so customers control where AI requests run.
- Give the official superadmin account unrestricted Hybrid AI and BYOK access so internal testing can use providers, local setup, all AI modes, and unlimited provider slots without subscription prompts.
- Show Retail POS Connections at the top of the Retail workspace with Square connect, status, sync, merchant, imported-data, and disconnect controls while keeping CSV and Excel upload available below.
- Add a Square retail integration foundation with encrypted OAuth token storage, normalized POS records, read-only sync history, webhook intake, and a Retail Integrations status page so merchants can connect POS data without replacing CSV uploads.
- Remove visible version labels from the app header and sidebar footer while keeping version details in account system information.
- Show UseClevr Pro launch pricing as fixed EUR, GBP, USD, and CAD monthly list prices with checkout validation based on billing country.
- Expand Preferences into Regional Preferences with Auto locale detection, manual currency, number, date, timezone, and language settings, and dynamic formatting previews.
- Align the app top navigation toolbar so search, subscription, action icons, and logout share consistent sizing, spacing, and vertical centering.
- Hide Mentoring and Book Demo entry points while returning disabled Mentoring pages as unavailable until the feature returns.
- Replace the broken Demo account CTA with a Start Free flow that sends guests to registration and signed-in users to the dashboard.
- Redesign generated PDF reports with dashboard-matched executive styling, five-page structure, deterministic profitability calculations, professional number formatting, and customer-safe report language.
- Add Business Balanced Scorecard reporting to generated reports and selected dashboards with deterministic perspective scores, confidence notes, and model-specific metrics.
- Separate dataset processing type from business model so local retail, ecommerce, SaaS, startup, investor, marketplace, and generic datasets receive model-specific routing, dashboard KPIs, map eligibility, suggestions, and AI context.
- Add a production-grade Credit Engine foundation with auditable reservations, finalized charges, released failures, real sidebar balances, provider usage capture, and metered AI analysis, AI Assistant, and report generation paths.
- Fix Dataset Library deletion so confirmed single and bulk deletes remove authorized datasets, reset selection and confirmation states, keep failed items retryable, and show a centered accessible confirmation dialog.
- Add the Accuracy Engine Phase 1 retrieval foundation with guarded Neon capability detection, safe retrieval-document storage, bounded dataset-context ingestion, hybrid semantic and keyword search, superadmin diagnostics, and tenant-isolation validation.
- Make the Executive Dashboard use one dataset summary for uploaded dataset counts, processed rows, file types, detected columns, Daily Health freshness, and compact tabbed analytics.
- Show a persistent Standard Upload success panel with dataset summary, rows, columns, analysis status, dashboard navigation, dataset navigation, and upload-another actions.
- Add an Executive Daily Health Check that generates and caches one workspace brief per day with health scoring, AI confidence, executive summary, priorities, risks, anomalies, recommendations, forecast, impact, alerts, dashboard preview, and history browsing.
- Show the main Dashboard as a launch-ready executive BI command center with real uploaded-data KPIs, trends, inventory, financials, world map, dataset analytics, AI activity, health scores, recommendations, and upload guidance when data is missing.
- Show geographic dataset analysis through a professional BI-style world map with real location detection, restrained glowing nodes, flow lines, metric cards, hover tooltips, and a clean empty state when no geographic columns exist.
- Keep the main Dashboard focused on general workspace overview while categorized uploads route Standard datasets to analysis, Retail datasets to Retail, Profitability datasets to Profitability, Accountancy datasets to Accountancy, and Pre-bookkeeping datasets to Pre-bookkeeping.
- Show a compact animated multilingual badge in the Usy header that cycles supported languages and explains same-language replies on hover or tap.
- Keep Usy focused on UseClevr business-data workflows while answering supported-language questions in the detected language, including localized refusals for unrelated topics.
- Make Usy answer spontaneous multilingual questions with language detection, UseClevr-aware fallback guidance, and quick prompts for credits, upload blocks, plan choice, and data analysis.
- Limit Demo mode to the Free plan's shared dataset, row, upload, AI-credit, and feature-access rules so demo access cannot exceed Free account capabilities.
- Strengthen Business plan cards with 250 datasets, larger uploads, Accounting AI, document processing, dedicated support, and Upgrade to Business actions.
- Consolidate Subscription, Billing, and Credit Rules into one Subscription Management page with Overview, Billing, AI Usage & Credits, and Terms & Conditions tabs.
- Replace public Free Trial messaging with Free plan and Upgrade to Pro copy so the only free entry point is the limited Free plan.
- Simplify customer-facing plan feature lists so Free, Pro, and Business pricing cards focus on current upload, analysis, report, export, accounting, support, dataset, and AI-credit benefits.
- Support both Pro and Business plan selection in checkout so Business upgrade actions open the €420/month Business package and Stripe receives the Business price.
- Use a single `6.svg` file as the browser tab favicon.
- Show sidebar Analyst Credits from current dataset usage so Free accounts display the same used count as Dataset Overview.
- Show completed sidebar badges for Business, Accountancy, and Retail from the latest saved Business Profile status.
- Remove app zoom controls completely and simplify theme toggle to a single sun/moon button.
- Add a global cookie consent banner with essential-only, accept-all, and preference-management choices for analytics and product-improvement cookies.
- Show Free, fixed multi-currency Pro launch pricing, and Business pricing consistently across subscription, billing, checkout, upgrade, pricing, FAQ, assistant, Stripe, and sales surfaces.
- Provide globally oriented Terms of Service and Privacy Policy pages with GDPR, UK GDPR, CCPA, CPRA, international user, cross-border processing, Stripe payment, AI processing, SEO, and working internal legal links.
- Replace the floating Help Chat with Usy, a premium UseClevr AI Business Intelligence Assistant that uses the assistant avatar, balanced header spacing, refined cyan-lilac motion, bright suggestion chips, Hybrid AI when available, and UseClevr-specific fallback answers.
- Extend admin and superadmin Usy into UseClevr Company Brain Lite for platform customers, plans, credits, uploads, errors, AI traces, billing settings, discount rules, MCP tokens, failed analyses, user issues, and platform status.
- Make Usy role-aware with route, plan, usage, intent-scored fallback answers, admin-safe guidance, and contextual follow-up chips for short natural messages.
- Refine the opened Usy assistant into a premium flex panel with a compact text header, centered avatar welcome card, visible suggestion chips, scroll-only conversation area, and compact fixed input.
- Keep Usy billing answers on current monthly pricing, showing Pro at €40/month and Business at €420/month without annual pricing guesses.
- Position the opened Usy desktop assistant panel lower below the top UI so it feels properly spaced from the browser and app header.
- Show contextual follow-up chips after each Usy response so users can continue with relevant next-step questions.
- Show Free plan dataset limits as an upgrade path on upload surfaces instead of a failed-upload error.
- Simplify MVP authentication to email-password, email verification, password reset, and demo access while removing Google and LinkedIn sign-in.
- Add Business Intelligence Engine Phase 1 so uploaded datasets automatically receive profiling, KPI detection, business health scoring, risk and opportunity detection, executive summaries, and prioritized recommended actions.
- Add centralized Hybrid AI feature gates so Lite includes private chat, CSV/Excel analysis, dashboard insights, provider management, provider health checks, Auto/Local/Cloud modes, AI Assistant integration, and dataset-aware chat, while MEGA enforces multiple providers, provider fallback, multi-document analysis, AI reports, audit logs, and roadmap actions.
- Add metadata-only AI privacy audit logging so users and superadmins can see which provider handled each AI request, whether data stayed local or went to cloud, and whether fallback routing was used.
- Route the existing AI Assistant through Hybrid AI provider routing so general and dataset-aware chat share the same BYOAI modes, summarized dataset context, fallback rules, and provider status display.
- Make Hybrid AI Chat dataset-aware so users can select a dataset, ask business questions, and receive answers from summarized context, KPI extracts, column profiles, sample rows, and provider routing status.
- Add a Hybrid AI Chat page so signed-in users can test configured AI providers through the universal adapter with provider, model, local/cloud route, fallback, and unavailable status shown in the chat.
- Add Hybrid AI provider health checks so users can validate enabled providers with reachability, latency, model confirmation, model discovery, classified errors, and offline-safe routing before analysis.
- Add Phase 1 Bring Your Own AI provider management so users can connect multiple encrypted AI providers, test latency and model availability, choose a default provider, and route analysis through automatic fallback.
- Add Hybrid AI mode switching so users can choose Auto, Offline local-only, or Cloud-only routing with provider health checks and visible routing status.
- Show a complete AI Providers settings page with provider list, add and edit dialog, connection results, detected models, explicit default and fallback selectors, and priority routing.
- Show Bring Your Own AI as the recommended Hybrid AI setup path and mark UseClevr Helper downloads as coming soon until signed binaries are available.
- Route AI Assistant answers through the selected AI provider with automatic fallback and show provider status on assistant responses.
- Route dataset summaries, predictive summaries, analyst narratives, investigation findings, comparison narratives, query explanations, and report chat through selected AI providers with automatic default-cloud fallback.
- Unlock Hybrid AI Lite and Hybrid AI MEGA modules from the same UseClevr Helper installation, with module access driven by the signed-in subscription.
- Add the UseClevr Helper local bridge for Hybrid AI, including protected desktop-helper downloads, branded private-analysis status, and an optional helper chat panel in the AI Assistant.
- Give Free accounts exactly two included analyst credits, then route upload, analysis, and report-download continuation through the existing Stripe upgrade path.
- Show superadmin and admin accounts as unlimited for analyst usage without decrementing included credits or showing upgrade blocking.
- Show the authenticated dashboard as an executive report-style workspace with health scores, AI readiness, KPI cards, chart panels, risks, opportunities, recommendations, activity, and quick actions.
- Show the same self-running AI demo on the login page so visitors see the spreadsheet pain, AI analysis, discovered insights, and recommended action story before signing in.
- Show a premium self-running homepage hero demo that connects spreadsheet search pain to upload, AI analysis, discovered insights, and a recommended next action.
- Generate contextual AI Assistant suggestions automatically when a dataset is selected, with retail, inventory, sales, finance, SaaS, and fallback question sets.
- Remove setup progress and guided tour popups so onboarding stays focused on Business Profile, Accountancy, Dataset Upload, and Analysis.
- Use a single sun/moon button for theme switching in display controls.
- Show Business and Accountancy onboarding badges in the sidebar so users can see required setup steps, completion progress, and completed status before starting analysis.
- Redesign Account settings as a wider control center with Profile, Company, Subscription, Security, account status, completion indicators, and a Continue Setup action.
- Refine Business Profile setup with context-aware questions, smarter business-type examples, clearer validation, accessible focus states, and a more rewarding completion screen.
- Expand Business Profile setup into a professional multi-step wizard that collects tax, payroll, insurance, fixed-cost, margin, cash-reserve, and growth assumptions for more accurate uploaded-data analysis.
- Show Accountancy as a pre-bookkeeping center for new users with document upload, package generation, export, accountant email, and Business Profile context guidance instead of an unavailable state.
- Show Retail Inventory Analyst results in scrollable tables with every matching product row, SKU, stock, sales, profit, margin, last-sale, and owner action details so store owners can decide what to reorder, discount, bundle, or protect.
- Show the dashboard as a personalized AI retail business report with real-data KPIs, inventory health, product tables, supplier and category analysis, ABC classification, forecast notes, and prioritized recommendations.
- Require hashed email verification codes from the UseClevr email sender before email-password accounts open the dashboard, including signup verification, every-login verification, expiry, attempt limits, and resend cooldowns.
- Send verification emails through Resend only and log sanitized provider error details when delivery fails so production diagnostics show sender-domain and API rejections without exposing secrets.
- Log masked email-password auth milestones and provide Railway auth-flow diagnostics so production registration and login failures identify the exact broken step.
- Add a temporary env-gated superadmin fallback verification path so platform access survives email delivery failures without exposing the fallback code.
- Expose a guarded Resend status diagnostic endpoint and verification-send script for Railway troubleshooting.

### Fixed

- Store Business Profile setup in one organization-scoped profile record so Business, Accountancy, Tax, Compliance, Reporting, and AI use the same saved context immediately after the wizard saves.
- Send selected-dataset AI Assistant fallback questions through the configured Gemini provider in production so broader dataset questions return grounded answers instead of provider setup errors.
- Classify selected-dataset AI Assistant cloud-provider failures with safe production diagnostics so support can distinguish missing keys, rejected keys, quota, model, timeout, and network issues.
- Normalize selected-dataset AI Assistant cloud-provider keys before requests so quoted or padded deployment secrets do not block production answers.
- Keep selected-dataset AI Assistant questions working in production by falling back to configured Gemini or Antigravity cloud AI when saved provider settings fail or no saved provider handles the request.
- Answer selected-dataset AI Assistant questions with grounded direct dataset responses, retryable failure states, and separate Usy chat behavior.
- Resolve Pro and Business checkout from a shared market-based Stripe price flow so Pro keeps its selected market and Business shows unavailable markets until approved prices exist.
- Keep Square OAuth test and production connections isolated with environment-matched callbacks, Square endpoints, and state validation.
- Resolve Square OAuth callbacks to the configured application domain so test connections return to the UseClevr test app.
- Answer dataset-aware declining sales segment questions from complete-period data with direct calculated findings when an AI provider is unavailable.
- Route Square OAuth callbacks through the application with one canonical callback URL, state-bound connection completion, and safe Retail Integrations success and error redirects.
- Show one Standard Upload success panel with full KPI values, standard dashboard routing, dataset detail navigation, and upload-another reset actions.
- Use the configured Square environment for Retail POS OAuth, token, revoke, and API requests so production settings no longer fall back to sandbox.
- Load the Retail workspace POS Connections section without database errors by applying the Retail POS schema during deployment and showing Not Connected when no POS connection exists.
- Require authentication for interactive demo access so anonymous visitors register before opening demo routes, uploads, AI analysis, or demo verification.
- Pair Revenue and Expenses profitability uploads into one isolated profitability analysis with distinct gross, operating, and net profit calculations plus report/download actions.
- Show Generate Report on selected dashboards and save the finished report into Reports & Downloads with PDF and CSV actions.
- Parse AI Assistant responses from one raw response body so failed JSON parsing no longer triggers consumed-body errors.
- Restore stable dataset navigation by reverting the row-preview and dashboard report-generation routing changes.
- Preserve admin and superadmin authorization from the first authenticated request so credit, Hybrid AI, setup, report, assistant, and dataset-analysis gates do not show upgrade prompts.
- Show admin and superadmin accounts as unlimited across subscription, header, sidebar, and upload flows while Standard and Profitability uploads route successful results to the correct analysis pages.
- Keep unlimited analyst credits strictly tied to authenticated admin and superadmin roles so normal Free accounts cannot inherit the bypass and unlimited accounts do not show fake credit balances.
- Return structured JSON for every Standard Upload failure, preserve request IDs, clean up failed persistence, and prevent duplicate upload submissions from creating duplicate datasets or charges.
- Keep the Usy assistant launcher fixed in the bottom-right viewport corner so it does not cover the sidebar, navigation, credits card, or dashboard content.
- Enforce included credits before uploads so Free accounts with no available credits see the same zero balance in sidebar, profile, subscription, upload, and API responses.
- Render the World Map with bundled country shapes, visible borders, mapped bubbles, non-overlapping statistics, and Railway-safe geography assets.
- Show uploaded datasets as ready after preparation completes and display a pending-analysis message while analysis preparation runs.
- Delete selected Dataset Library rows through a confirmation flow that removes authorized datasets, cleans related records, refreshes usage counters, and keeps failed rows selected with clear partial-failure feedback.
- Render Executive Dashboard detail tabs in-place so tab changes replace the content below the tab bar without route navigation, page jumps, or duplicate stacked sections.
- Create Standard Upload fallback datasets with the same minimal Dataset fields as Retail Upload and report exact development details when dataset creation fails.
- Route Standard Upload through a minimal fallback endpoint that saves CSV and Excel datasets without AI, credit, helper, health, or daily request checks.
- Make Standard Upload use the same minimal upload contract as Retail Upload so file upload creates datasets before any optional usage or AI analysis work runs.
- Keep Standard Upload independent from daily AI request counting so dataset creation continues when AI usage tracking is unavailable and upload errors no longer expose database query details.
- Route Standard, Retail, and Profitability uploads through one shared upload contract so CSV and Excel uploads save the correct dataset category, redirect to the right workspace, and show exact stage-based failures instead of vague bad-request or unavailable errors.
- Enforce dataset module separation across upload, dataset library, detail, analysis, Accountancy, Profitability, and Pre-bookkeeping routes so each dataset opens only in its matching workspace.
- Show exact missing upload fields when dataset upload validation fails so Standard Upload no longer returns an unexplained bad request.
- Let Standard Upload try the same dataset creation flow as Retail Upload instead of stopping at a separate database availability check.
- Prevent production upload pages from calling localhost helper health checks so standard dataset uploads continue when optional Hybrid AI is offline.
- Fix Business checkout payment readiness so the €420/month Business plan uses the configured Stripe monthly price and no longer shows a missing-provider warning when Stripe is configured.
- Prevent Downloads upgrade prompts and cards from rendering before usage, plan, and role state resolves so admin and superadmin sessions do not see Free-plan upgrade flashes.
- Fix dataset detail and forecast actions so dataset pages use the same signed-in access rules, analysis avoids broken dataset navigation, and forecast guidance names missing data requirements.
- Fix authenticated sidebar page spacing globally so page greetings and first headings start below the sticky top navigation without clipping.
- Fix dashboard report greeting spacing and Business Profile completion scoring so completed visible profile fields show 100%.
- Fix Dashboard 2.0 TypeScript build blockers so production builds complete.
- Remove hardcoded pricing text from the homepage preview so validation accepts the public landing page.
- Add consistent spacing below page headers on Downloads, Datasets, Business, Accountancy, and Retail pages so content cards do not crowd the top navigation.
- Show plan price and a secure checkout button in the Upgrade to Pro modal, then start Stripe Checkout directly with a visible error if payment setup fails.
- Center billing review panel to prevent sidebar squeezing on Account/Settings page
- Fix Retail Inventory Analyst build by using a browser-safe CSV parser in the client component
- changed: ignore the local ChatGPT MCP OAuth private key so it cannot be accidentally committed to the repository
