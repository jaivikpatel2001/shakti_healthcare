import Link from "next/link";
import { menu } from "@/config/navigation";
import { site } from "@/config/site";
import { PointerSwitch } from "@/components/interactions/Interactions";
import { AddToHome } from "@/components/pwa/AddToHome";
import { AnalyticsChoice } from "./Analytics";
import { Logo } from "./Logo";

const link = "inline-block py-1.5 text-muted hover:text-ink hover:underline";
/** Products and Contact have no pages below them, so they join the first column. */
const [first, ...others] = menu.filter(({ children }) => children);
const groups = [{ ...first, children: [...first.children!, ...menu.filter(({ children }) => !children)] }, ...others];

export const Footer = () => (
  <footer className="on-deep bg-deep pb-(--dock) text-white">
    <div className="wrap grid gap-x-10 gap-y-12 pb-12 pt-20 sm:grid-cols-2 lg:grid-cols-12">
      <div className="sm:col-span-2 lg:col-span-3">
        <Logo className="h-16 w-auto" />
        <p className="mt-6 max-w-xs text-muted">{site.description}</p>
      </div>
      <nav id="pages" aria-label="Footer" className="needs-network grid grid-cols-2 gap-x-8 gap-y-8 sm:col-span-2 sm:grid-cols-4 lg:col-span-6">
        {groups.map(({ label, children }) => (
          <div key={label}>
            <h2 className="font-semibold">{label}</h2>
            <ul className="mt-3">
              {children!.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="lg:col-span-3">
        <h2 className="font-semibold">Contact</h2>
        <address className="mt-3 space-y-1 not-italic text-muted">
          <p>
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </p>
          <p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
              {site.phone}
            </a>
          </p>
          <p className="py-1.5">
            {site.address}
          </p>
          {site.social.map(({ label, href }) =>
            href ? (
              <p key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                  {label}
                </a>
              </p>
            ) : null,
          )}
        </address>
      </div>
    </div>
    <div className="wrap small border-t border-steel py-7 text-muted">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:pr-20">
        <p className="mr-auto">© {site.name}</p>
        <Link href="/privacy" className={link}>
          Privacy policy
        </Link>
        <Link href="/terms" className={link}>
          Terms of use
        </Link>
        <AnalyticsChoice className={link} />
        <PointerSwitch />
      </div>
      <AddToHome className="mt-3" />
      {site.draft && (
        <p className="mt-4 max-w-3xl">
          Review draft. The list of products is real. Names, numbers, addresses and certificates are samples. Photographs are stand-ins and do not show the company&rsquo;s plant or people.
        </p>
      )}
    </div>
  </footer>
);
