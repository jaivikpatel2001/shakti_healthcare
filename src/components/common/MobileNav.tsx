"use client";

import { FlaskConical, House, Mail, Menu, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { openMenu } from "./MenuSheet";

const ITEMS = [
  { label: "Home", href: "/", icon: House },
  { label: "Products", href: "/products", icon: FlaskConical },
  { label: "Quality", href: "/quality", icon: ShieldCheck },
  { label: "Contact", href: "/contact", icon: Mail },
  // Without JavaScript this goes to the footer's full list of pages.
  { label: "Menu", href: "#pages", icon: Menu },
];

const AtPath = () => <Bar path={usePathname()} />;

/** The bar at the bottom of the screen below 1024px. */
export const MobileNav = () => (
  <Suspense fallback={<Bar path="/products" />}>
    <AtPath />
  </Suspense>
);

function Bar({ path }: { path: string }) {
  const found = ITEMS.findIndex(({ href }) => (href === "/" ? path === "/" : path.startsWith(href)));
  const active = found < 0 ? ITEMS.length - 1 : found;
  const [away, setAway] = useState(false);

  // The hero film gets the whole screen while someone scrolls down through it. Scrolling up brings the bar back.
  useGSAP(
    () => {
      const hero = path === "/" && "film" in document.documentElement.dataset && document.querySelector("#sky")?.parentElement;
      if (!hero) return setAway(false);
      const film = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress, direction }) => setAway(direction > 0 && progress > 0.01 && progress < 0.9),
      });
      return () => film.kill();
    },
    { dependencies: [path] },
  );

  return (
    <nav
      aria-label="Quick"
      inert={away}
      className={`bottom-bar fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-30 mx-auto max-w-md transition duration-300 lg:hidden ${
        away ? "translate-y-24 opacity-0" : ""
      }`}
    >
      <ul className="relative grid h-full grid-cols-5 p-1.5">
        {/* The capsule slides to the active item, and its two halves close as it lands. */}
        <li
          aria-hidden
          className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/5)] transition-transform duration-280 ease-out"
          style={{ transform: `translateX(${active * 100}%)` }}
        >
          <span key={active} className="capsule-halves absolute inset-x-0.5 inset-y-0 flex">
            <span className="flex-1 rounded-l-2xl bg-action/14" />
            <span className="flex-1 rounded-r-2xl bg-action/14" />
          </span>
        </li>
        {ITEMS.map(({ label, href, icon: Icon }, i) => {
          const inside = (
            <>
              <Icon className={`size-5.5 ${i === active ? "fill-current/20" : ""}`} strokeWidth={i === active ? 2.25 : 1.75} aria-hidden />
              <span className="bottom-label text-xs leading-none">{label}</span>
            </>
          );
          const look = `relative flex h-full min-w-11 flex-col items-center justify-center gap-1.5 rounded-2xl ${
            i === active ? "font-semibold text-action" : "font-medium text-ink"
          }`;
          return (
            <li key={label}>
              {i === ITEMS.length - 1 ? (
                <a
                  href={href}
                  role="button"
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    event.preventDefault();
                    openMenu(path);
                  }}
                  onKeyDown={(event) => event.key === " " && (event.preventDefault(), openMenu(path))}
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
