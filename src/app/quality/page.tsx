import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { quality } from "@/content/quality";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Certificates, Teams, Tests, Trace } from "@/sections/quality";

export const metadata = pageMeta("Supplier qualification documents and quality system", `${quality.lead} Choose the documents you need and send one request.`, "/quality");

export default function Quality() {
  if (!isPageEnabled("/quality")) return <ComingSoon name="quality" />;
  return (
    <>
      <PageHero title={quality.title} lead={quality.lead} photo={quality.image} detail={quality.document} shape="pair">
        <a href="#documents" className="btn btn-primary">
          Request documents
        </a>
      </PageHero>
      <Teams />
      <Tests />
      <Trace />
      <Certificates />
      <NextStep
        href="/insights/certificate-of-analysis"
        label="How to read a certificate"
        text="What to look at first on a certificate of analysis."
      />
    </>
  );
}
