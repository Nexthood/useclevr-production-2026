import { registerHooks } from "node:module";
import { resolve as resolveEntitlement } from "./hooks-entitlement.mjs";

const session = "export async function auth() { return globalThis.clevrSyncTestSession; }";
const credits = `
  export async function reserveCredits() { return { success: true, operationId: "test-credit" }; }
  export async function finalizeCredits() { return { success: true }; }
  export async function releaseCredits() {}
`;
const mocks = new Map([
  ["@/lib/auth/auth", session],
  ["@/lib/billing/credit-engine", credits],
  ["next/cache", "export function revalidatePath() {}"],
]);

registerHooks({
  resolve(specifier, context, next) {
    const mock = mocks.get(specifier);
    return mock
      ? { url: `data:text/javascript,${encodeURIComponent(mock)}`, shortCircuit: true }
      : resolveEntitlement(specifier, context, next);
  },
});
