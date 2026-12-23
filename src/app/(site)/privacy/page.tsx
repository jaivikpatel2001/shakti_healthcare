import { privacy } from "@/content/legal";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { LegalPage } from "@/sections/LegalPage";

export const metadata = pageMeta(privacy.title, privacy.lead, "/privacy");

export default function Privacy() {
  if (!isPageEnabled("/privacy")) return <ComingSoon name="privacy policy" />;
  return <LegalPage {...privacy} />;
}
