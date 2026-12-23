import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Analytics } from "@/components/common/Analytics";
import { Dock } from "@/components/common/Dock";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import { Preloader } from "@/components/common/Preloader";
import { Shortcuts } from "@/components/common/Shortcuts";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { Interactions } from "@/components/interactions/Interactions";
import { Worker } from "@/components/pwa/Worker";
import { environment } from "@/config/environment";
import { searchable, site } from "@/config/site";
import { shareImages } from "@/lib/meta";
import { JsonLd, siteSchema } from "@/lib/schema";
import { BAR } from "@/lib/theme";
import "../globals.css";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-display" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Pharmaceutical raw material manufacturing | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, url: "/", images: shareImages },
  robots: { index: searchable, follow: searchable },
  verification: { google: environment.searchConsole || undefined },
};

// Lets the page reach under a phone's notch and home bar. Everything that must stay clear uses the safe-area values.
export const viewport: Viewport = { viewportFit: "cover" };

// Runs before first paint, so a saved dark theme never flashes light.
// installOffer keeps the browser's one offer to install the site: see AddToHome.tsx.
// data-film marks visitors who get the scroll story: motion allowed and no data saver.
// data-loading shows the preloader on every load and refresh, except with reduced motion or data saver. It leaves when the page
// has loaded and the two pipes have met; globals.css hides it after 3 seconds whatever happens here.
const firstPaint = `(function(d){addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.installOffer=e});try{var t=localStorage.getItem("theme");if(t=="auto")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
if(t=="dark"){d.setAttribute("data-theme",t);document.querySelector("meta[name=theme-color]").content="${BAR.dark}"}}catch(e){}
if(matchMedia("(prefers-reduced-motion: no-preference)").matches&&!(navigator.connection&&navigator.connection.saveData)){d.setAttribute("data-film","");d.setAttribute("data-loading","");
addEventListener("load",function(){setTimeout(function(){d.setAttribute("data-loading","done");setTimeout(function(){d.removeAttribute("data-loading")},500)},Math.max(0,900-performance.now()))})}})(document.documentElement)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={BAR.light} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: firstPaint }} />
        <JsonLd data={siteSchema} />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="btn btn-primary fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">
          Skip to main content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
        <Shortcuts />
        <Interactions />
        <Analytics />
        <Worker />
      </body>
    </html>
  );
}
