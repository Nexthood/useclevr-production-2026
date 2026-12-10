export const AVOUCH_REFERRAL_COOKIE = "sc_click"
export const AFFILIATE_CONSENT_COOKIE = "useclevr_affiliate_consent"

export function isAvouchClickId(value: unknown): value is string {
  return typeof value === "string" && /^[\w-]{1,40}$/.test(value)
}
