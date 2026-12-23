"use client";

import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import type { NavItem } from "@/config/navigation";
import { site } from "@/config/site";
import { useScrolledPast } from "@/lib/useScrolledPast";
import { Logo } from "./Logo";
import { openMenu } from "./MenuSheet";
import { ThemeToggle } from "./ThemeToggle";
import { WelcomeVoice } from "./WelcomeVoice";

type Props = { navigation: NavItem[] };

const AtPath = (props: Props) => <Bar {...props} path={usePathname()} />;

/** An address that is not prerendered is only known on request. Until then the bar shows as on any inner page. */
export const Header = (props: Props) => (
  <Suspense fallback={<Bar {...props} path="" />}>
    <AtPath {...props} />
  </Suspense>
);

function Bar({ path, navigation }: Props & { path: string }) {
  const home = path === "/";
  const [open, setOpen] = useState<string | null>(null);
  const scrolled = useScrolledPast(24);
  // Over the homepage film the bar takes the dark colours. On every page it is see-through until the opening has moved.
  const pastSky = useScrolledPast("sky");
  const over = home && !pastSky && !open;
  const clear = over || (!home && !scrolled && !open);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        clear ? "border-transparent" : "border-rule bg-paper"
      }`}
      onPointerLeave={() => setOpen(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.currentTarget.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }}
    >
      <div
        data-theme={over ? "dark" : undefined}
        className={`wrap flex items-center justify-between gap-6 text-ink transition-[height] duration-300 ease-out ${over ? "on-dark" : ""} ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" aria-label={`${site.name}, home`} className="shrink-0">
          <Logo className="h-8 w-auto md:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden h-full xl:block">
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <ul className="flex h-full items-stretch">
                {navigation.map((item) => (
                  <li
                    key={item.label}
                    className="flex"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.children ? item.label : null)}
                  >
                    {item.children ? (
                      <button
                        type="button"
                        aria-expanded={open === item.label}
                        onClick={(e) => {
                          // Hover has already opened it for a mouse, so only keyboard and touch toggle.
                          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                          setOpen(open === item.label && !mouse ? null : item.label);
                        }}
                        className="flex items-center gap-1 whitespace-nowrap px-2.5 text-[0.9375rem] font-medium hover:text-action 2xl:px-3.5 aria-expanded:text-action"
                      >
                        {item.label}
                        <ChevronDown
                          className={`size-4 transition-transform duration-200 ${open === item.label ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                    ) : (
                      <Link href={item.href} className="flex items-center whitespace-nowrap px-2.5 text-[0.9375rem] font-medium hover:text-action 2xl:px-3.5">
                        {item.label}
                      </Link>
                    )}
                    {/* Sits right after its button so Tab moves into it. Positioned against the header, not the item. */}
                    <AnimatePresence>
                      {item.children && open === item.label && (
                        <m.div
                          className="absolute inset-x-0 top-full border-b border-rule bg-paper"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="wrap grid grid-cols-12 gap-8 py-10">
                            <p className="lead col-span-4 max-w-xs text-muted">{item.note}</p>
                            <ul className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-1">
                              {item.children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpen(null)}
                                    className="group -mx-4 block rounded px-4 py-3 hover:bg-mist"
                                  >
                                    <span className="block font-semibold group-hover:text-action">{child.label}</span>
                                    <span className="block text-[0.9375rem] text-muted">{child.note}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </MotionConfig>
          </LazyMotion>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex">
            <WelcomeVoice />
            <ThemeToggle />
          </div>
          <Link href="/contact" className="btn btn-primary hidden min-h-11 py-2 text-[0.9375rem] lg:inline-flex">
            Request a quote
          </Link>
          <button
            type="button"
            onClick={() => openMenu(path)}
            aria-label="Open menu"
            className="hidden size-11 place-items-center rounded hover:bg-mist lg:grid xl:hidden"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}
