"use client";

import { NativeSigning } from "@/components/partners/native-signing";
import { useLanguage } from "@/lib/i18n/language-context";

export const dynamic = "force-dynamic";
export default function PartnerSigningPage() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-5 py-14">
      <h1 className="text-3xl font-semibold">{t('partnerProgram')}</h1>
      <NativeSigning />
    </main>
  );
}
