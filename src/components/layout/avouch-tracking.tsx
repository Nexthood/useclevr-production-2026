"use client"

import { COOKIE_CONSENT_KEY, getCookieConsent } from "@/lib/privacy/cookie-consent"
import {
  addAvouchReferralFragment,
  AFFILIATE_CONSENT_COOKIE,
  AVOUCH_REFERRAL_COOKIE,
  readAvouchClickFromUrl,
} from "@/lib/referrals/avouch"
import { usePathname, useSearchParams } from "next/navigation"
import Script from "next/script"
import { useCallback, useEffect, useRef, useState } from "react"

const COOKIE_ATTRIBUTES = "Path=/; Secure; SameSite=Lax"
const THIRTY_DAYS = 30 * 24 * 60 * 60

export function AvouchTracking({ nonce }: { nonce?: string }) {
  const [enabled, setEnabled] = useState(false)
  const pendingClick = useRef<string | undefined>(undefined)
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const syncReferral = useCallback(() => {
    if (window.location.hostname !== "app.useclevr.com") return

    const consent = getCookieConsent()
    const url = new URL(window.location.href)
    const referralHash = url.hash.startsWith("#sc_click=")
    const click = readAvouchClickFromUrl(url)

    if (click) pendingClick.current = click

    const analyticsAllowed = consent?.analytics === true
    const maxAge = analyticsAllowed ? THIRTY_DAYS : 0
    document.cookie = `${AFFILIATE_CONSENT_COOKIE}=1; Domain=useclevr.com; Max-Age=${maxAge}; ${COOKIE_ATTRIBUTES}`

    if (analyticsAllowed && pendingClick.current) {
      document.cookie = `${AVOUCH_REFERRAL_COOKIE}=${pendingClick.current}; Max-Age=${THIRTY_DAYS}; ${COOKIE_ATTRIBUTES}`
    } else if (!analyticsAllowed) {
      document.cookie = `${AVOUCH_REFERRAL_COOKIE}=; Max-Age=0; ${COOKIE_ATTRIBUTES}`
    }
    setEnabled(analyticsAllowed)

    const originalUrl = url.href
    if (url.searchParams.has(AVOUCH_REFERRAL_COOKIE)) url.searchParams.delete(AVOUCH_REFERRAL_COOKIE)
    if (consent) {
      pendingClick.current = undefined
      if (referralHash) url.hash = ""
    } else if (pendingClick.current) {
      // Keep the handoff through first-party navigation and reloads while consent is undecided.
      addAvouchReferralFragment(url, pendingClick.current)
    }

    if (url.href !== originalUrl) window.history.replaceState(window.history.state, "", url)
  }, [])

  useEffect(() => {
    syncReferral()
  }, [pathname, searchParams, syncReferral])

  useEffect(() => {
    function carryReferral(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || getCookieConsent() || !(event.target instanceof Element)) return
      const click = readAvouchClickFromUrl(new URL(window.location.href)) ?? pendingClick.current
      if (!click) return
      const link = event.target.closest<HTMLAnchorElement>("a[href]:not([download])")
      if (!link || (link.target && link.target !== "_self")) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || !/^\/(?:app(?:\/|$)|login\/?$|signup\/?$|register\/?$|subscription\/?$)/.test(url.pathname)) return

      if (url.hash && readAvouchClickFromUrl(url) !== click) return

      // Let the browser carry the hash across a protected page's HTTP redirect to sign-in.
      addAvouchReferralFragment(url, click)
      event.preventDefault()
      window.location.assign(url.href)
    }

    document.addEventListener("click", carryReferral, true)
    window.addEventListener(COOKIE_CONSENT_KEY, syncReferral)
    window.addEventListener("hashchange", syncReferral)
    window.addEventListener("storage", syncReferral)
    return () => {
      document.removeEventListener("click", carryReferral, true)
      window.removeEventListener(COOKIE_CONSENT_KEY, syncReferral)
      window.removeEventListener("hashchange", syncReferral)
      window.removeEventListener("storage", syncReferral)
    }
  }, [syncReferral])

  return enabled ? (
    <Script
      id="useclevr-avouch"
      src="https://app.avouchapi.com/av.js"
      strategy="afterInteractive"
      nonce={nonce}
    />
  ) : null
}
