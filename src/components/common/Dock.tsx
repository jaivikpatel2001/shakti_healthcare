"use client";

import { FlaskConical, House, Menu, MessageSquareText, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const ITEMS = [
  { label: "Home", href: "/", icon: House },
  { label: "Products", href: "/products", icon: FlaskConical },
  { label: "Enquire", href: "/contact", icon: MessageSquareText },
  { label: "Quality", href: "/quality", icon: ShieldCheck },
  // Without JavaScript this goes to the footer's full list of pages.
  { label: "Menu", href: "#pages", icon: Menu },
];

/** The header owns the menu. Anything else asks for it with this event. */
export const OPEN_MENU = "open-menu";

const AtPath = () => <Bar path={usePathname()} />;

/** The bar at the bottom of the screen below 1024px. Enquire sits in a round sight glass, one thumb's reach from anywhere. */
export const Dock = () => (
  <Suspense fallback={<Bar path="" />}>
    <AtPath />
  </Suspense>
);

function Bar({ path }: { path: string }) {
  const [away, setAway] = useState(false);

  // The scroll story gets the whole screen while someone moves down through it. Moving up brings the bar back.
  useEffect(() => {
    let before = scrollY;
    const update = () => {
      const story = document.querySelector<HTMLElement>("[data-story]");
      const inside = !!story && "film" in document.documentElement.dataset && scrollY > 40 && scrollY < story.offsetTop + story.offsetHeight - innerHeight * 1.2;
      if (Math.abs(scrollY - before) > 4 || !inside) setAway(inside && scrollY > before);
      before = scrollY;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [path]);

  return (
    <nav aria-label="Quick" inert={away} className={`dock needs-network fixed inset-x-0 bottom-0 z-30 border-t-4 border-pipe bg-floor pb-[env(safe-area-inset-bottom)] transition-transform duration-300 lg:hidden ${away ? "translate-y-[130%]" : ""}`}>
      <ul className="mx-auto grid h-17 max-w-lg grid-cols-5">
        {ITEMS.map(({ label, href, icon: Icon }, i) => {
          const here = href === "/" ? path === "/" : path.startsWith(href);
          const inside =
            i === 2 ? (
              <>
                <span className="absolute -top-6 grid size-15 place-items-center rounded-full border-[5px] border-steel bg-action text-on-action shadow-[0_0_0_4px_var(--floor)]">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="mt-9 text-xs leading-none">{label}</span>
              </>
            ) : (
              <>
                <Icon className="size-5.5" strokeWidth={here ? 2.4 : 1.75} aria-hidden />
                <span className="text-xs leading-none">{label}</span>
              </>
            );
          const look = `relative flex h-full flex-col items-center justify-center gap-1.5 font-medium ${here ? "text-action" : "text-ink"}`;
          return (
            <li key={label}>
              {i === 4 ? (
                <a
                  href={href}
                  role="button"
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    event.preventDefault();
                    dispatchEvent(new Event(OPEN_MENU));
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== " ") return;
                    event.preventDefault();
                    dispatchEvent(new Event(OPEN_MENU));
                  }}
                  className={look}
                >
                  {inside}
                </a>
              ) : (
                <Link href={href} aria-current={path === href ? "page" : undefined} className={look}>
                  {inside}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
