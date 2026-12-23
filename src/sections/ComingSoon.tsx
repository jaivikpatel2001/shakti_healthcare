import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";
import { mailto, site } from "@/config/site";
import { comingSoon } from "@/content/coming-soon";

/** Stands in for a page that is switched off in src/config/page-visibility.ts. `name` completes "The ... page is coming soon." */
export function ComingSoon({ name }: { name: string }) {
  return (
    <PageHero title={`The ${name} page is coming soon.`} lead={comingSoon.lead} photo={comingSoon.image} shape="vessel">
      <Link href="/" className="btn btn-primary">
        Back to home
      </Link>
      {/* Until the site leaves draft the address is a sample that reaches nobody. */}
      {!site.draft && (
        <a href={mailto("Enquiry")} className="btn btn-line">
          Email us
        </a>
      )}
    </PageHero>
  );
}
