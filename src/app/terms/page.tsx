import { terms } from "@/content/legal";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { LegalPage } from "@/sections/LegalPage";

export const metadata = pageMeta(terms.title, terms.lead, "/terms");

export default function Terms() {
  if (!isPageEnabled("/terms")) return <ComingSoon name="terms and conditions" />;
  return <LegalPage {...terms} />;
}
