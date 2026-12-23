import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Analytics } from "@/components/common/Analytics";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import { MenuSheet } from "@/components/common/MenuSheet";
import { MobileNav } from "@/components/common/MobileNav";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Interactions } from "@/components/interactions/Interactions";
import { Worker } from "@/components/pwa/Worker";
import { environment } from "@/config/environment";
import { navigation } from "@/config/navigation";
import { searchable, site } from "@/config/site";
import { shareImages } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { JsonLd, siteSchema } from "@/lib/schema";
import { BAR } from "@/lib/theme";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Pharmaceutical raw material manufacturer in India | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, url: "/", images: shareImages },
  robots: { index: searchable, follow: searchable },
  verification: { google: environment.searchConsole || undefined },
};

// Lets the page reach under a phone's notch and home bar. Everything that must stay clear uses the safe-area values.
export const viewport: Viewport = { viewportFit: "cover" };

// Runs before first paint, so a saved dark theme never flashes light and the hero never changes height.
// data-film marks visitors who get the scroll film: motion allowed and no data saver.
// installOffer keeps the browser's one offer to install the site: see AddToHome.tsx.
// data-loading shows the preloader to the same visitors, on every load and refresh.
const firstPaint = `(function(d){addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.installOffer=e});try{var t=localStorage.getItem("theme");if(t=="auto")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
if(t=="dark"){d.setAttribute("data-theme",t);document.querySelector("meta[name=theme-color]").content="${BAR.dark}"}}catch(e){}
if(matchMedia("(prefers-reduced-motion: no-preference)").matches&&!(navigator.connection&&navigator.connection.saveData)){d.setAttribute("data-film","");d.setAttribute("data-loading","")}})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={archivo.variable} suppressHydrationWarning>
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
        <SmoothScroll>
          <Header navigation={navigation} />
          <main id="main">{children}</main>
          <Footer />
          <aside aria-label="Shortcuts">
            <WhatsAppButton />
            <ScrollToTop />
          </aside>
          <MobileNav />
          <MenuSheet navigation={navigation} search={isPageEnabled("/products")} />
        </SmoothScroll>
        <Interactions />
        <Analytics />
        <Worker />
      </body>
    </html>
  );
}
