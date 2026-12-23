import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { research } from "@/content/research";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Scale } from "@/sections/research/Scale";
import { Project, Work } from "@/sections/research/sections";

export const metadata = pageMeta("API process development and scale-up", research.lead, "/research");

export default function Research() {
  if (!isPageEnabled("/research")) return <ComingSoon name="R&D" />;
  return (
    <>
      <PageHero title={research.title} lead={research.lead} photo={research.image} shape="lens" />
      <Scale />
      <Work />
      <Project />
      <NextStep href="/products" label="See what we make" text="Five categories, searchable by name or CAS number." />
    </>
  );
}
