import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import {
  checkPromotionInputs,
  classifyRequiredChecks,
  classifySourceCheck,
  existingPublication,
  promote,
  requiredSourceCheck,
  selectPromotionPr,
} from "../server/railway/promote-beta.mjs";

const head = "a".repeat(40);
const artifact = "b".repeat(40);
const env = {
  GITHUB_REF: "refs/heads/beta",
  GITHUB_SHA: head,
  VERIFIED_BETA_SHA: head,
  VERIFIED_DIST_TEST_SHA: artifact,
  CONFIRM: "yes",
};
assert.doesNotThrow(() => checkPromotionInputs(env));
for (const options of [
  { GITHUB_REF: "refs/heads/main" },
  { VERIFIED_BETA_SHA: artifact },
  { VERIFIED_DIST_TEST_SHA: "" },
  { CONFIRM: "no" },
  { APP_ONLY: "true" },
  { APPROVED_APP_ONLY_ARTIFACT: head },
]) assert.throws(() => checkPromotionInputs({ ...env, ...options }));

const source = { name: requiredSourceCheck, head_sha: head, app: { id: 15368 }, id: 1 };
assert.equal(classifySourceCheck([], head).state, "missing");
assert.equal(classifySourceCheck([{ ...source, head_sha: artifact }], head).state, "missing");
assert.equal(classifySourceCheck([{ ...source, app: { id: 2 } }], head).state, "missing");
assert.equal(classifySourceCheck([{ ...source, status: "in_progress" }], head).state, "pending");
for (const [conclusion, expected] of [["success", "successful"], ["cancelled", "cancelled"], ["failure", "failed"]]) {
  assert.equal(classifySourceCheck([{ ...source, status: "completed", conclusion }], head).state, expected);
}
assert.equal(classifySourceCheck([
  { ...source, status: "completed", conclusion: "success" },
  { ...source, id: 2, status: "queued" },
], head).state, "pending");

assert.equal(classifyRequiredChecks([]), "missing");
for (const [bucket, state] of [["pass", "successful"], ["pending", "pending"], ["fail", "failed"], ["cancel", "cancelled"], ["skipping", "failed"]]) {
  assert.equal(classifyRequiredChecks([{ name: requiredSourceCheck, bucket }]), state);
}
assert.equal(classifyRequiredChecks([
  { name: requiredSourceCheck, bucket: "pass" }, { name: "extra required check", bucket: "pending" },
]), "pending");

const pr = { headRefName: "beta", baseRefName: "main", state: "OPEN", headRefOid: head };
const merged = { ...pr, state: "MERGED" };
assert.equal(selectPromotionPr([merged], head), merged);
assert.equal(selectPromotionPr([merged, pr], head), pr);
assert.equal(selectPromotionPr([merged, { ...pr, isCrossRepository: true }], artifact), undefined);
assert.throws(() => selectPromotionPr([pr, pr], head));

const running = { status: "in_progress", conclusion: null };
const failed = { status: "completed", conclusion: "failure" };
const published = { status: "completed", conclusion: "success" };
assert.equal(existingPublication([]), undefined);
assert.equal(existingPublication([failed]), failed);
assert.equal(existingPublication([failed, running]), running);
assert.equal(existingPublication([failed, published]), published);

const betaPath = ".github/workflows/beta-maintenance.yml";
const prodPath = ".github/workflows/branch-maintenance.yml";
const beta = readFileSync(betaPath, "utf8");
const prod = readFileSync(prodPath, "utf8");
assert.match(beta, /push:\s*\n\s*branches:\s*\[beta\]/);
assert.match(beta, /if: inputs\.promote_to_production != true/);
assert.match(beta, /if: github\.event_name == 'workflow_dispatch' && inputs\.promote_to_production == true/);
assert.match(beta, /cancel-in-progress: false/);
assert.doesNotMatch(beta, /gh pr merge|--auto/);
assert.equal(existsSync(".github/workflows/auto-merge.yml"), false);
assert.match(prod, /Dist publish is only allowed from main/);
assert.match(prod, /UseClevr-Source: \$GITHUB_SHA/);
assert.match(prod, /UseClevr-Test-Artifact:/);
assert.match(prod, /--force-with-lease=/);
assert.match(prod, /--verify-promotion/);
assert.match(prod, /push:\s*\n\s*branches:\s*\[main\]/);
const promotion = readFileSync("scripts/server/railway/promote-beta.mjs", "utf8");
assert.match(promotion, /"--merge", "--match-head-commit", head/);
assert.doesNotMatch(promotion, /"--admin"|"--auto"|2>\/dev\/null/);
assert.match(promotion, /status === "successful" && pr.mergeable === "MERGEABLE"/);

async function testPromotionRecovery() {
  const merge = "c".repeat(40);
  let currentPr: Record<string, unknown> | undefined;
  let creations = 0;
  let merges = 0;
  let dispatches = 0;

  const response = (value: string | object) => ({
    status: 0,
    stdout: typeof value === "string" ? value : JSON.stringify(value),
    stderr: "",
  });
  const commands = (args: string[]) => {
    const [command, subcommand, target] = args;
    if (command === "api") {
      if (subcommand.includes("/commits/")) {
        return response({ check_runs: [{ ...source, status: "completed", conclusion: "success" }] });
      }
      if (subcommand.includes("/contents/")) {
        return response(Buffer.from(JSON.stringify({ sourceRevision: head })).toString("base64"));
      }
      if (subcommand.endsWith("/beta")) return response(head);
      if (subcommand.endsWith("/dist-test")) return response(artifact);
      if (subcommand.endsWith("/main")) return response(merge);
    }
    if (command === "pr" && subcommand === "list") return response(currentPr ? [currentPr] : []);
    if (command === "pr" && subcommand === "create") {
      creations++;
      currentPr = { ...pr, number: 1, title: "PR: fixture", mergeable: "MERGEABLE", mergeStateStatus: "UNSTABLE" };
      return response("https://github.com/example/repo/pull/1");
    }
    if (command === "pr" && subcommand === "view" && currentPr) return response(currentPr);
    if (command === "pr" && subcommand === "edit" && currentPr) {
      currentPr.title = args.at(-1);
      return response("");
    }
    if (command === "pr" && subcommand === "checks") {
      return response([{ name: requiredSourceCheck, bucket: "pass", state: "SUCCESS" }]);
    }
    if (command === "pr" && subcommand === "merge") {
      assert.equal(target, "1");
      assert.equal(args.at(-1), head);
      merges++;
      currentPr = { ...currentPr, state: "MERGED", mergeStateStatus: "UNKNOWN", mergeCommit: { oid: merge } };
      return response("");
    }
    if (command === "run" && subcommand === "list") return response(dispatches ? [published] : []);
    if (command === "workflow" && subcommand === "run") {
      assert.ok(args.includes(`expected_main_sha=${merge}`));
      assert.ok(args.includes("expected_artifact=standard"));
      dispatches++;
      return response("");
    }
    throw new Error(`Unexpected fixture command: ${args.slice(0, 3).join(" ")}`);
  };
  const request = async () => Response.json({ ok: true }, { headers: { "x-useclevr-test-revision": head } });
  await promote({ ...env, GITHUB_REPOSITORY: "example/repo" }, { run: commands, request });
  await promote({ ...env, GITHUB_REPOSITORY: "example/repo" }, { run: commands, request });
  assert.deepEqual({ creations, merges, dispatches }, { creations: 1, merges: 1, dispatches: 1 });
}

testPromotionRecovery().then(() => {
  console.log("Beta promotion diagnostics, approval, protected merge and recovery tests passed.");
}).catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
