import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { careers } from "@/content/careers";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Openings, Teams } from "@/sections/careers";

export const metadata = pageMeta("Careers", careers.lead, "/careers");

export default function Careers() {
  if (!isPageEnabled("/careers")) return <ComingSoon name="careers" />;
  return (
    <>
      <PageHero title={careers.title} lead={careers.lead} photo={careers.image} detail={careers.detail} shape="layered" />
      <Teams />
      <Openings />
      <NextStep href="/about" label="Get to know the company" text="What we do, how we work and who answers for it." />
    </>
  );
}
