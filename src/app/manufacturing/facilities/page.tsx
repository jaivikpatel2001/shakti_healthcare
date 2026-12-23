import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { facilities } from "@/content/manufacturing";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Flow, Spaces, Visit } from "@/sections/manufacturing/sections";

export const metadata = pageMeta("Manufacturing facilities and laboratories", facilities.lead, "/manufacturing/facilities");

export default function Facilities() {
  if (!isPageEnabled("/manufacturing/facilities")) return <ComingSoon name="facilities" />;
  return (
    <>
      <PageHero title={facilities.title} lead={facilities.lead} trail={[{ name: "Manufacturing", href: "/manufacturing" }]} current="Facilities" photo={facilities.image} shape="full" />
      <Flow />
      <Spaces />
      <Visit />
      <NextStep href="/quality" label="See how a batch is tested" text="Two teams, one record, and six questions for every powder." />
    </>
  );
}
