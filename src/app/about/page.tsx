import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { about } from "@/content/about";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Journey, Leadership, Promises, Purpose, Story } from "@/sections/about";

export const metadata = pageMeta("Company profile", about.lead, "/about");

export default function About() {
  if (!isPageEnabled("/about")) return <ComingSoon name="about" />;
  return (
    <>
      <PageHero title={about.title} lead={about.lead} photo={about.image} shape="edge" />
      <Story />
      <Purpose />
      <Promises />
      <Journey />
      <Leadership />
      <NextStep href="/manufacturing" label="See how a batch is made" text="Five stages, from reaction to packing." />
    </>
  );
}
