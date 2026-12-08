"use client";

import { PartnerApplication } from "@/components/partners/partner-application";
import { useLanguage } from "@/lib/i18n/language-context";
import { useEffect } from "react";

export const dynamic = "force-dynamic";
export default async function PartnerApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ partnershipType?: string; program?: string }>;
}) {
  const { partnershipType, program } = await searchParams;
  const { t } = useLanguage();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = document.documentElement.getAttribute('data-lang') || 'en';
    }
  }, []);

  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-5 py-12 sm:py-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-primary">{t('partnerProgram')}</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('subtitle')}</h1>
        <p className="text-lg leading-8 text-muted-foreground">{t('description')}</p>
      </header>
      <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-9">
        <PartnerApplication partnershipType={partnershipType} program={program} />
      </section>
    </main>
  );
}

