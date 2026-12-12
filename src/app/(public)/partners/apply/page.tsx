import { PartnerApplyClient } from "./partner-apply-client";

export const dynamic = "force-dynamic";

export default async function PartnerApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ partnershipType?: string; program?: string }>;
}) {
  const { partnershipType, program } = await searchParams;

  return <PartnerApplyClient partnershipType={partnershipType} program={program} />;
}
