import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { sustainability } from "@/content/sustainability";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Community, Measures, Solvent, Water, WorkingWell } from "@/sections/sustainability";

export const metadata = pageMeta("Solvent recovery, water, waste and CSR", sustainability.lead, "/sustainability");

export default function Sustainability() {
  if (!isPageEnabled("/sustainability")) return <ComingSoon name="sustainability" />;
  return (
    <>
      <PageHero title={sustainability.title} lead={sustainability.lead} photo={sustainability.image} shape="water" />
      <Water />
      <Solvent />
      <WorkingWell />
      <Measures />
      <Community />
      <NextStep href="/careers" label="Work with us" text="Production, quality, research, engineering and supply." />
    </>
  );
}
