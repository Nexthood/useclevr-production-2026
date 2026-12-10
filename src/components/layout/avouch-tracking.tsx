"use client"

import { COOKIE_CONSENT_KEY, getCookieConsent } from "@/lib/privacy/cookie-consent"
import { AFFILIATE_CONSENT_COOKIE, AVOUCH_REFERRAL_COOKIE, isAvouchClickId } from "@/lib/referrals/avouch"
import Script from "next/script"
import { useEffect, useState } from "react"

const COOKIE_ATTRIBUTES = "Path=/; Secure; SameSite=Lax"
const THIRTY_DAYS = 30 * 24 * 60 * 60

export function AvouchTracking({ nonce }: { nonce?: string }) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    let pendingClick: string | undefined

    function syncReferral() {
      if (window.location.hostname !== "app.useclevr.com") return

      const consent = getCookieConsent()
      const url = new URL(window.location.href)
      const referralHash = url.hash.startsWith("#sc_click=")
      const click = url.searchParams.get(AVOUCH_REFERRAL_COOKIE) ??
        (referralHash ? url.hash.slice("#sc_click=".length) : null)

      if (isAvouchClickId(click)) pendingClick = click

      const analyticsAllowed = consent?.analytics === true
      const maxAge = analyticsAllowed ? THIRTY_DAYS : 0
      document.cookie = `${AFFILIATE_CONSENT_COOKIE}=1; Domain=useclevr.com; Max-Age=${maxAge}; ${COOKIE_ATTRIBUTES}`

      if (analyticsAllowed && pendingClick) {
        document.cookie = `${AVOUCH_REFERRAL_COOKIE}=${pendingClick}; Max-Age=${THIRTY_DAYS}; ${COOKIE_ATTRIBUTES}`
      } else if (!analyticsAllowed) {
        document.cookie = `${AVOUCH_REFERRAL_COOKIE}=; Max-Age=0; ${COOKIE_ATTRIBUTES}`
      }
      setEnabled(analyticsAllowed)
      if (!consent) return

      pendingClick = undefined
      if (click !== null) {
        url.searchParams.delete(AVOUCH_REFERRAL_COOKIE)
        if (referralHash) url.hash = ""
        window.history.replaceState(window.history.state, "", url)
      }
    }

    syncReferral()
    window.addEventListener(COOKIE_CONSENT_KEY, syncReferral)
    window.addEventListener("hashchange", syncReferral)
    window.addEventListener("storage", syncReferral)
    return () => {
      window.removeEventListener(COOKIE_CONSENT_KEY, syncReferral)
      window.removeEventListener("hashchange", syncReferral)
      window.removeEventListener("storage", syncReferral)
    }
  }, [])

  return enabled ? (
    <Script
      id="useclevr-avouch"
      src="https://app.avouchapi.com/av.js"
      strategy="afterInteractive"
      nonce={nonce}
    />
  ) : null
}
