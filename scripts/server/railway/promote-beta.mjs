import { spawnSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

export const requiredSourceCheck = "Validate source and production build / validate";
const actionsAppId = 15368;
const shaPattern = /^[a-f0-9]{40}$/;
const testOrigin = "https://test.useclevr.com";

export function checkPromotionInputs(env) {
  const { GITHUB_REF, GITHUB_SHA, VERIFIED_BETA_SHA, VERIFIED_DIST_TEST_SHA } = env;
  if (GITHUB_REF !== "refs/heads/beta" || env.CONFIRM !== "yes" || env.APP_ONLY === "true") {
    throw new Error("Dispatch promotion from beta with confirm=yes after authenticated TEST verification. Publish app-only TEST artifacts in a separate run.");
  }
  if (!shaPattern.test(VERIFIED_BETA_SHA ?? "") || VERIFIED_BETA_SHA !== GITHUB_SHA ||
      !shaPattern.test(VERIFIED_DIST_TEST_SHA ?? "")) {
    throw new Error("Supply the full verified beta and dist-test SHAs. The beta SHA must match the dispatched revision.");
  }
  if (env.APPROVED_APP_ONLY_ARTIFACT && env.APPROVED_APP_ONLY_ARTIFACT !== VERIFIED_DIST_TEST_SHA) {
    throw new Error("The configured production app-only pin differs from the verified TEST artifact.");
  }
}

export function classifySourceCheck(checks, head) {
  const check = checks.filter((entry) => entry.name === requiredSourceCheck &&
    entry.head_sha === head && entry.app?.id === actionsAppId)
    .sort((a, b) => b.id - a.id)[0];
  if (!check) return { state: "missing" };
  const state = check.status !== "completed" ? "pending"
    : check.conclusion === "success" ? "successful"
    : check.conclusion === "cancelled" ? "cancelled" : "failed";
  return { state, detail: check.conclusion ?? check.status, url: check.html_url };
}

function gh(args) {
  const result = spawnSync("gh", args, { encoding: "utf8", timeout: 30_000 });
  if (result.error) throw result.error;
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

function readRequiredChecks(repo, pr, run) {
  const result = run(["pr", "checks", String(pr), "--repo", repo, "--required", "--json", "name,bucket,state,link"]);
  if (!result.stdout.trim() && /no (required )?checks reported/i.test(result.stderr)) return [];
  if (![0, 1, 8].includes(result.status) || !result.stdout.trim()) {
    throw new Error(`Unable to read required checks on PR #${pr}: ${result.stderr.trim()}`);
  }
  return JSON.parse(result.stdout);
}

export function classifyRequiredChecks(checks) {
  if (!checks.some((check) => check.name === requiredSourceCheck)) return "missing";
  if (checks.some((check) => check.bucket === "cancel")) return "cancelled";
  if (checks.some((check) => check.bucket === "fail" || !["pass", "skipping", "pending"].includes(check.bucket))) return "failed";
  if (checks.some((check) => check.bucket === "pending")) return "pending";
  return checks.some((check) => check.name === requiredSourceCheck && check.bucket === "pass")
    ? "successful" : "failed";
}

export function selectPromotionPr(prs, head) {
  const exact = prs.filter((pr) => !pr.isCrossRepository && pr.headRefName === "beta" && pr.baseRefName === "main");
  const open = exact.filter((pr) => pr.state === "OPEN");
  if (open.length > 1) throw new Error("Multiple open beta-to-main PRs need review before promotion.");
  return open[0] ?? exact.find((pr) => pr.state === "MERGED" && pr.headRefOid === head);
}

export function existingPublication(runs) {
  return runs.find((run) => run.conclusion === "success" || run.status !== "completed") ?? runs[0];
}

export async function promote(env, { run = gh, request = fetch, pause = delay } = {}) {
  checkPromotionInputs(env);
  function output(args) {
    const result = run(args);
    if (result.status !== 0) throw new Error(`gh ${args.slice(0, 2).join(" ")} failed: ${result.stderr.trim()}`);
    return result.stdout.trim();
  }

  const repo = env.GITHUB_REPOSITORY;
  const head = env.VERIFIED_BETA_SHA;
  const artifact = env.VERIFIED_DIST_TEST_SHA;
  const api = (path, args = []) => output(["api", `repos/${repo}/${path}`, ...args]);
  const branchSha = (branch) => api(`git/ref/heads/${branch}`, ["--jq", ".object.sha"]);
  const fields = "number,state,isDraft,isCrossRepository,baseRefName,headRefName,headRefOid,mergeable,mergeStateStatus,mergeCommit,url,title";
  const prView = (number) => JSON.parse(output(["pr", "view", String(number), "--repo", repo, "--json", fields]));

  async function verifyTest() {
    if (branchSha("beta") !== head || branchSha("dist-test") !== artifact) {
      throw new Error("beta or dist-test changed. Verify the current TEST build and dispatch with those SHAs.");
    }
    const marker = api(`contents/dist/data-config/partner-contract-test-deploy.json?ref=${artifact}`, ["--jq", ".content"]);
    if (JSON.parse(Buffer.from(marker, "base64").toString()).sourceRevision !== head) {
      throw new Error("The approved dist-test artifact was built from a different beta revision.");
    }
    const health = await request(`${testOrigin}/api/health`, {
      redirect: "error", cache: "no-store", signal: AbortSignal.timeout(12_000),
    });
    if (!health.ok || health.headers.get("x-useclevr-test-revision") !== head || (await health.json()).ok !== true) {
      throw new Error("TEST is not serving the verified beta revision with healthy status.");
    }
  }

  await verifyTest();
  const linkedCheck = classifySourceCheck(
    JSON.parse(api(`commits/${head}/check-runs?check_name=${encodeURIComponent(requiredSourceCheck)}&filter=latest`)).check_runs,
    head,
  );
  console.log(`Required source check for ${head}: ${linkedCheck.state} ${linkedCheck.detail ?? ""} ${linkedCheck.url ?? ""}`);
  if (linkedCheck.state === "pending") {
    throw new Error("Wait for Validate Source to complete on the verified beta SHA, then dispatch promotion again.");
  }
  if (linkedCheck.state !== "successful") {
    throw new Error("Run or rerun Validate Source on the exact beta SHA and review its result before promoting.");
  }

  const findPr = () => selectPromotionPr(JSON.parse(output([
    "pr", "list", "--repo", repo, "--base", "main", "--head", "beta",
    "--state", "all", "--limit", "100", "--json", fields,
  ])), head);
  let pr = findPr();
  if (!pr) {
    console.log(`Creating the release PR for ${head}. GitHub may require approval to start PR workflows created by GITHUB_TOKEN.`);
    const args = ["pr", "create", "--repo", repo, "--base", "main", "--head", "beta",
      "--title", "PR: promote verified beta release", "--body", `Verified TEST beta: ${head}\n\nVerified TEST artifact: ${artifact}`];
    const created = run(args);
    pr = created.status === 0 ? prView(created.stdout.trim()) : findPr();
    if (!pr) throw new Error(`Unable to resolve the release PR: ${created.stderr.trim()}`);
  }

  const number = pr.number;
  for (let attempt = 1; attempt <= 60; attempt++) {
    pr = prView(number);
    if (pr.isCrossRepository || pr.baseRefName !== "main" || pr.headRefName !== "beta" || pr.headRefOid !== head) {
      throw new Error(`PR #${number} no longer matches the verified beta revision.`);
    }
    if (pr.state === "MERGED") break;
    if (pr.state !== "OPEN" || pr.isDraft) {
      throw new Error(`PR #${number} is ${pr.isDraft ? "draft" : pr.state}. Review it before retrying promotion.`);
    }
    if (!pr.title.startsWith(`PR-${number}:`)) {
      const title = pr.title.replace(/^PR(?:-\d+)?:\s*/, "");
      output(["pr", "edit", String(number), "--repo", repo, "--title", `PR-${number}: ${title}`]);
    }

    const checks = readRequiredChecks(repo, number, run);
    const status = classifyRequiredChecks(checks);
    console.log(`PR #${number}: merge=${pr.mergeStateStatus}, required checks=${status} (attempt ${attempt}/60)`);
    for (const check of checks) console.log(`  ${check.name}: ${check.state} ${check.link ?? ""}`);
    if (["failed", "cancelled"].includes(status)) throw new Error("Resolve or rerun the listed required PR checks before promotion.");
    if (status === "missing") {
      console.log("If the PR shows an approval banner, approve its GitHub Actions run. Check trigger paths and required check names if the check is still absent.");
    }
    if (["BEHIND", "DIRTY"].includes(pr.mergeStateStatus)) {
      throw new Error("Update beta from main, publish TEST, and verify the updated beta revision.");
    }
    // The promotion job itself can be pending on the PR head and show as UNSTABLE.
    // GitHub still applies branch protection to this exact-head merge.
    if (status === "successful" && pr.mergeable === "MERGEABLE" &&
        ["CLEAN", "UNSTABLE"].includes(pr.mergeStateStatus)) {
      await verifyTest();
      const result = run(["pr", "merge", String(number), "--repo", repo, "--merge", "--match-head-commit", head]);
      pr = prView(number);
      if (pr.state === "MERGED") break;
      if (result.status !== 0) throw new Error(`GitHub rejected the protected merge: ${result.stderr.trim()}`);
    }
    if (attempt < 60) await pause(20_000);
  }

  const merge = pr.mergeCommit?.oid;
  if (pr.state !== "MERGED" || !shaPattern.test(merge ?? "")) {
    throw new Error(`PR #${number} is still ${pr.state} (merge state ${pr.mergeStateStatus}). Review the required checks and merge rules shown above.`);
  }
  if (branchSha("main") !== merge) throw new Error("main advanced after the merge. Review the current production candidate before deploying.");
  const publication = existingPublication(JSON.parse(output([
    "run", "list", "--repo", repo, "--workflow", "branch-maintenance.yml", "--branch", "main",
    "--commit", merge, "--json", "status,conclusion,url",
  ])));
  if (publication) {
    if (publication.status === "completed" && publication.conclusion !== "success") {
      throw new Error(`Production publication already ran for ${merge} and concluded ${publication.conclusion}. Review and rerun ${publication.url}.`);
    }
    console.log(`Production publication already exists for ${merge}: ${publication.status} ${publication.url}`);
    return;
  }
  output(["workflow", "run", "branch-maintenance.yml", "--repo", repo, "--ref", "main",
    "-f", `expected_main_sha=${merge}`,
    "-f", `expected_artifact=${env.APPROVED_APP_ONLY_ARTIFACT || "standard"}`]);
  console.log(`Merged PR #${number} at ${merge} and requested production publication.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  promote(process.env).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
