export const AVOUCH_REFERRAL_COOKIE = "sc_click"
export const AFFILIATE_CONSENT_COOKIE = "useclevr_affiliate_consent"

export function isAvouchClickId(value: unknown): value is string {
  return typeof value === "string" && /^[\w-]{1,40}$/.test(value)
}

export function readAvouchClickFromUrl(url: URL): string | undefined {
  const query = url.searchParams.get(AVOUCH_REFERRAL_COOKIE)
  if (isAvouchClickId(query)) return query

  const fragment = url.hash.startsWith("#sc_click=") ? url.hash.slice("#sc_click=".length) : null
  return isAvouchClickId(fragment) ? fragment : undefined
}

export function addAvouchReferralFragment(url: URL, click: string) {
  if (!url.hash) url.hash = `sc_click=${click}`
}
