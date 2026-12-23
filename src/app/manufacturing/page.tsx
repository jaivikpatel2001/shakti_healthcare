import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { manufacturing } from "@/content/manufacturing";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Changeover, Equipment } from "@/sections/manufacturing/sections";
import { Stages } from "@/sections/manufacturing/Stages";

export const metadata = pageMeta("API manufacturing process, stage by stage", manufacturing.lead, "/manufacturing");

export default function Manufacturing() {
  if (!isPageEnabled("/manufacturing")) return <ComingSoon name="manufacturing" />;
  return (
    <>
      <PageHero title={manufacturing.title} lead={manufacturing.lead} photo={manufacturing.image} />
      <Stages />
      <Changeover />
      <Equipment />
      <NextStep href="/manufacturing/facilities" label="See where it happens" text="Production, laboratories, utilities and storage." />
    </>
  );
}
