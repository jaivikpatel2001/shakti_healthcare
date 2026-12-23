import Link from "next/link";
import { navigation, subPages } from "@/config/navigation";
import { site } from "@/config/site";
import { PointerSwitch } from "@/components/interactions/Interactions";
import { AddToHome } from "@/components/pwa/AddToHome";
import { AnalyticsChoice } from "./Analytics";
import { Logo } from "./Logo";

const products = navigation.filter((item) => item.label === "Products").flatMap(subPages);
const company = navigation.filter((item) => item.label !== "Products").flatMap((item) => [item, ...subPages(item)]);
const whiteLogo = { "--logo-ink": "#fff", "--logo-teal": "#fff", "--logo-rule": "#fff" } as React.CSSProperties;

const linkClass = "inline-block py-1.5 text-deep-muted transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-foot pb-[calc(env(safe-area-inset-bottom)+var(--bar))] text-white">
      <div className="wrap grid gap-x-8 gap-y-12 pb-12 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3" style={whiteLogo}>
          <Logo className="h-12 w-auto" />
          <p className="mt-6 max-w-xs text-deep-muted">{site.description}</p>
        </div>

        <nav aria-label="Company" id="pages" className="lg:col-span-4">
          <h2 className="font-semibold">Company</h2>
          <ul className="mt-3 columns-2 gap-8">
            {company.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="lg:col-span-2">
          <h2 className="font-semibold">Products</h2>
          <ul className="mt-3">
            {products.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-3 space-y-3 not-italic text-deep-muted">
            <p>{site.address || "[Address to confirm]"}</p>
            <p>{site.phone ? <a href={`tel:${site.phone}`} className={linkClass}>{site.phone}</a> : "[Telephone to confirm]"}</p>
            <p>{site.email ? <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a> : "[Email to confirm]"}</p>
          </address>
          <ul className="mt-5 flex gap-5 text-deep-muted">
            {site.social.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                ) : (
                  `[${s.label}]`
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap pr-20 md:pr-24">
        <div className="flex flex-col gap-3 border-t border-deep-rule py-8 text-[0.9375rem] text-deep-muted md:flex-row md:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="link inline-block py-1 hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="link inline-block py-1 hover:text-white">
              Terms and conditions
            </Link>
            <AnalyticsChoice className="link py-1 hover:text-white" />
            <PointerSwitch className="hover:text-white" />
          </div>
        </div>
        <AddToHome className="pb-6 text-deep-muted" />
        {site.draft && (
          <p className="pb-8 text-[0.9375rem] text-deep-muted">
            Review draft. Facts marked &ldquo;Sample data&rdquo;, the contact details and text in [brackets] are waiting for the company. The film and
            pictures were made for this draft and do not show company facilities or staff.
          </p>
        )}
      </div>
    </footer>
  );
}
