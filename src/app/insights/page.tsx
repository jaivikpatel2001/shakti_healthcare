import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { insights } from "@/content/insights";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { ArticleList } from "@/sections/insights";

export const metadata = pageMeta("Pharmaceutical raw material buying guides", insights.lead, "/insights");

export default function Insights() {
  if (!isPageEnabled("/insights")) return <ComingSoon name="insights" />;
  return (
    <>
      <PageHero title={insights.title} lead={insights.lead} />
      <ArticleList />
      <NextStep href="/quality#documents" label="Request documents" text="Build your supplier approval file in a few ticks." />
    </>
  );
}
