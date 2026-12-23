import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";

/** Stands in for a page that is switched off in src/config/page-visibility.ts. `name` completes "The ... page is coming soon." */
export const ComingSoon = ({ name }: { name: string }) => (
  <PageHead title={`The ${name} page is coming soon.`} lead="We are still preparing it. The homepage already shows what we make and how we make it.">
    <Link href="/" className="btn btn-primary">
      Back to home
    </Link>
  </PageHead>
);
