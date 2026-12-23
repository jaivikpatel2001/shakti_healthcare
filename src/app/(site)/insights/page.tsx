import { ArticleList } from "@/components/ui/ArticleList";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Short explanations of what happens to a powder before it reaches you, written for people who buy, test or use one.";
export const metadata = pageMeta("Insights on making pharmaceutical materials", lead, "/insights");

export default function Insights() {
  if (!isPageEnabled("/insights")) return <ComingSoon name="insights" />;
  return (
    <>
      <PageHead title="How materials are made, explained" lead={lead} photo={photos.crystals} />
      <section className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-8">
        <h2 className="sr-only">Articles</h2>
        <ArticleList />
      </section>
      <Closing title="A question we have not answered?" text="Ask it. If others would want to know as well, it may become the next article." href="/contact?about=technical" label="Ask a technical question" />
    </>
  );
}
