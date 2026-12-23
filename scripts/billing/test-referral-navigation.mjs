import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { test } from "node:test"

const lexical = createRequire(import.meta.resolve("@payloadcms/richtext-lexical"))
const { Window } = createRequire(lexical.resolve("@lexical/headless"))("happy-dom")
const url = "https://example.invalid/app/referral"
const link = "https://example.invalid/signup?ref=example"
const partnerPath = "/app/partners"

for (const [name, status, body] of [
  ["personal referral", 200, { referralLink: link, code: "example", stats: { clicks: 123, signups: 23, paidReferrals: 12, creditsEarned: 415 } }],
  ["active partner", 409, { dashboard: partnerPath }],
  ["unavailable referral", 409, { error: "Unavailable" }],
]) {
  test(`Referral Center stays open after a delayed ${name} response`, async (t) => {
    const window = new Window({ url })
    const { document } = window
    Object.assign(globalThis, { window, document, self: window, IS_REACT_ACT_ENVIRONMENT: true })
    const { act, createElement } = await import("react")
    const { createRoot } = await import("react-dom/client")
    const { default: ReferralCenter } = await import("../../src/app/(auth)/app/referral/page.tsx")
    const root = createRoot(document.body)
    t.after(async () => {
      await act(async () => root.unmount())
      await window.happyDOM.close()
    })

    const pending = Promise.withResolvers()
    const request = t.mock.method(globalThis, "fetch", () => pending.promise)
    const assign = t.mock.method(window.location, "assign", () => {})
    const replace = t.mock.method(window.location, "replace", () => {})
    await act(async () => root.render(createElement(ReferralCenter)))
    assert.equal(document.querySelector("h1")?.textContent, "Referral Center")
    assert.match(document.body.textContent, /Creating referral link/)
    assert.equal(request.mock.calls[0].arguments[0], "/api/referral")

    await act(async () => pending.resolve(Response.json(body, { status })))
    assert.equal(assign.mock.callCount(), 0)
    assert.equal(replace.mock.callCount(), 0)
    assert.equal(window.location.href, url)
    assert.equal(document.querySelector("h1")?.textContent, "Referral Center")
    assert.equal(Boolean(document.querySelector('a[href="/app/partners"]')), body.dashboard === partnerPath)
    if (status === 200) {
      assert.ok(document.body.textContent.includes(link))
      for (const value of Object.values(body.stats)) {
        assert.ok([...document.querySelectorAll("p")].some((p) => p.textContent === String(value)))
      }
      const write = t.mock.fn(async () => {})
      t.mock.getter(globalThis, "navigator", () => ({ clipboard: { writeText: write } }))
      const copy = [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Copy")
      assert.ok(copy && !copy.disabled)
      await act(async () => copy.click())
      assert.deepEqual(write.mock.calls[0].arguments, [link])
      assert.match(copy.textContent, /Copied!/)
    } else assert.match(document.body.textContent, /Personal referrals are unavailable/)
  })
}
