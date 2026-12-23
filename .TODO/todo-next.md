# Active TODO Queue

This file is the only active queue. Add confirmed implementation work here before it starts.

Get the T-number from `.TODO/config.json` before adding new tasks. Keep task numbers stable when
moving work between states.

## Label: stability

- T-1127. Keep the Referral Center open after asynchronous account checks and verify with a regular TEST account. (labels: stability, dashboard, testing)

- T-1113. Verify production recovery and native reseller prerequisites, provide a read-only native schema checker, and publish reviewed evidence with release blocked by unresolved security or hosted checks. (labels: stability, security, testing)

## Label: mcp

- T-807. Configure DNS CNAME records: `mcp.useclevr.com` → Railway production hostname, `mcp-test.useclevr.com` → Railway test hostname; verify subdomain routing to the Payload MCP endpoint. (labels: mcp, deployment, docs)
- T-822. Test Payload MCP endpoint accessibility on `mcp-test.useclevr.com` after DNS configuration. (labels: mcp, testing, deployment)
- T-823. Run end-to-end Payload MCP API-key auth and tool invocation tests via REST Client files in `docs/api-tests/mcp.http`. (labels: mcp, testing, security)
- T-824. Add "What types of questions can I ask?" example to the MCP FAQ collection showing dataset column queries, aggregation requests, and chart suggestions. (labels: mcp, faq, docs)
- T-841. Create a Payload MCP key with only the two locked demo-account read tools, set `PAYLOAD_MCP_TEST_API_KEY` on the Railway test service, deploy `beta` to `dist-test`, verify JSON-RPC discovery and calls, and create the ChatGPT developer-mode draft app. (labels: mcp, deployment, testing, security)
- T-845. Replace dashboard MCP references in markdown docs with Payload MCP migration wording and remove `/api/mcp` dashboard connector examples. (labels: mcp, docs, api)
- T-846. Update MCP REST Client examples to call Payload Streamable HTTP MCP with Bearer API-key auth and JSON-RPC discovery. (labels: mcp, testing, docs)
- T-847. Verify production and test MCP subdomains route only to Payload MCP, not dashboard MCP. (labels: mcp, deployment, testing)
- T-848. Document ChatGPT developer-mode setup for Payload MCP and remove dashboard MCP setup instructions. (labels: mcp, docs, deployment)

## Label: workflow

- T-1126. Promote a verified TEST revision through one protected beta-to-main release workflow and publish each production revision once. (labels: workflow, deployment, testing)


- T-1105. Implement versioned partner agreements, provider-backed sequential signatures, private execution evidence, audited contract administration and mandatory executed-agreement activation gates; keep production signing disabled until owner legal and provider approval. (labels: workflow, security, testing, docs)

- T-1097. Publish the validated Passport proxy-origin branch and open a review PR targeting beta; preserve main and exclude local test/cache artifacts from publication. (labels: workflow, auth, testing)

- T-1057. Restore the production Accountancy upload, review, Business Profile, categorization, export, and visible upload-choice workflow for CSV, Excel, and PDF files. (labels: workflow, upload, testing, business)
- T-849. Run the complete new-user acceptance journey through signup, CSV upload, verified KPIs and charts, dataset-specific AI answers, report review, support, and plan selection; fix every blocker that requires developer intervention. (labels: workflow, testing, upload, ai, dashboard)
- T-850. Implement the lightweight CSV privacy shield with sensitive-column detection, a clear warning, optional stable-placeholder anonymization, anonymized AI input, and a compact privacy report. (labels: ai, data, security, upload)
- T-853. Complete the sales-validation kit with current screenshots, privacy-safe founder and SME demo datasets, a repeatable demo script, pricing and trial guidance, and a short demo video. (labels: sales, docs, testing)
- T-854. Verify activation measurement for signup, first upload, first AI question, report review or download, checkout review, and support usage. (labels: metrics, sales, dashboard, testing)
- T-855. Verify trial, analyst credits, Stripe checkout, subscription state, billing portal, and upgrade prompts across Free, Pro, and Business plans. (labels: billing, payment, testing)
- T-856. Deploy the release candidate through beta and dist-test, verify Railway predeploy and startup, test `/api/health`, and run the usable-MVP smoke journey on the test host. (labels: deployment, testing, stability)
- T-857. Stabilize Excel upload parity with CSV parsing, preview, row counts, ownership, and clear error messages. (labels: data, upload, testing)
- T-858. Add privacy shield acceptance coverage for sensitive-column detection, warning, anonymization checkbox, anonymized AI input, and privacy report. (labels: ai, data, security, testing)
- T-859. Verify analysis response time and output quality on representative founder, SME, and e-commerce datasets. (labels: ai, data, quality, testing)
- T-860. After privacy shield implementation and acceptance pass, update product, developer, and sales docs with the verified user behavior and screenshots. (labels: docs, sales, workflow)
- T-861. Review Payload admin login and operator UI against the dashboard login and admin shell before release candidate. (labels: ui, auth, dashboard, testing)
- T-862. Prepare the release-candidate checklist for beta and dist-test: health, smoke journey, docs, TODO, changelog, and secret scan. (labels: deployment, testing, workflow)

## Label: auth

- T-1125. Verify the TEST and production Google OAuth client settings, synchronize the linked worksheet with a Google account on TEST, and promote the verified beta commit through the release workflow. (labels: auth, deployment, testing)

- T-1093. The operator restores private Railway access for production service useclevr app at https://app.useclevr.com, verifies runtime and predeploy database authentication, and runs the read-only Passport schema checker to record migration 0037 status; local configured credentials return PostgreSQL 28P01. (labels: auth, ai, deployment, testing)


## Deferred

## Missing task numbers

Reuse inactive number ranges for new non-sequential work when a shorter active ID is clearer:

- 1 through 806
- 808 through 821
- 825 through 840

## Suggestions

## Label: sales

- T-1103. Restore secure Railway access, verify production schema, backups and runtime configuration, prepare missing Stripe notifications, and obtain owner authorization before coordinated publication; deploy and verify company applications and the reseller landing page after secure access is restored; complete hosted registration, eligible payment and mature manual-settlement acceptance across both domains. (labels: sales, auth, billing, security, testing, deployment)

## Label: testing

- T-1107. Give partners distinct invitation errors and a sign-in recovery path, verify the affected production invitation and database targets with authorized read-only access, and complete hosted acceptance with the matching verified account. (labels: testing, auth, security, deployment)
