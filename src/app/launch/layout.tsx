import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { environment } from "@/config/environment";
import { launchDate } from "@/config/launch";
import { site } from "@/config/site";
import { opening } from "@/content/launch";
import { shareImages } from "@/lib/meta";
import "../globals.css";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-display" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

const title = `${(launchDate ? opening.title : opening.upgrade).slice(0, -1)} | ${site.name}`;
const description = `${site.name} opens its new website${launchDate ? ` on ${launchDate}` : " soon"}. ${site.description}`;

/** Never listed by search engines: it stands at the address of the homepage only until the opening. A shared link still gets its preview. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title, description, url: "/", images: shareImages },
  robots: { index: false, follow: false },
  verification: { google: environment.searchConsole || undefined },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#ffffff" };

/** A root layout of its own, so the launch page carries nothing of the website behind it: no menu, no footer, no addresses. */
export default function LaunchLayout({ children }: LayoutProps<"/launch">) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${text.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
