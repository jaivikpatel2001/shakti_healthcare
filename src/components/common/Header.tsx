"use client";

import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { isClosed, menu, type NavItem } from "@/config/navigation";
import { site } from "@/config/site";
import { AddToHome } from "@/components/pwa/AddToHome";
import { readTheme, setTheme, type Theme } from "@/lib/theme";
import { Logo } from "./Logo";
import { QuickSearch } from "@/components/ui/QuickSearch";
import { OPEN_MENU } from "./Dock";
import { ThemeToggle } from "./ThemeToggle";
import { WelcomeVoice } from "./WelcomeVoice";

const THEMES: [Theme, string][] = [["light", "Light"], ["dark", "Dark"], ["auto", "Same as device"]];

const AtPath = () => <Bar path={usePathname()} />;

/** Before the address is known, the same header shows without the current page marked. */
export const Header = () => (
  <Suspense fallback={<Bar path="" />}>
    <AtPath />
  </Suspense>
);

const within = ({ href, children }: NavItem, path: string) => [href, ...(children ?? []).map((child) => child.href)].some((at) => path === at || path.startsWith(`${at}/`));

/** See-through at the top of a page, a white bar with a line once the page has moved or a panel is open. */
function Bar({ path }: { path: string }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<string>();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setChoice] = useState<Theme>("light");
  const close = () => sheet.current!.close();

  useEffect(() => {
    const update = () => setScrolled(scrollY > 24);
    update();
    addEventListener("scroll", update, { passive: true });
    const show = () => {
      setChoice(readTheme());
      sheet.current!.showModal();
    };
    addEventListener(OPEN_MENU, show);
    const system = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => readTheme() === "auto" && setTheme("auto");
    system.addEventListener("change", follow);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener(OPEN_MENU, show);
      system.removeEventListener("change", follow);
    };
  }, [path]);

  return (
    <>
      <header
        data-solid={scrolled || open ? "" : undefined}
        className="fixed inset-x-0 top-0 z-40 border-b border-transparent pt-[env(safe-area-inset-top)] text-ink transition-[background-color,border-color] duration-150 data-solid:border-steel data-solid:bg-floor"
        onPointerLeave={() => setOpen(undefined)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(undefined)}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open) return;
          event.currentTarget.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
          setOpen(undefined);
        }}
      >
        <div className="wrap flex h-(--bar) items-center justify-between gap-2 sm:gap-6">
          <Link href="/" className="shrink-0">
            <Logo className="h-9 w-auto min-[22.5rem]:h-11 lg:h-13" />
          </Link>

          <nav aria-label="Main" className="needs-network hidden h-full lg:block">
            <ul className="flex h-full">
              {menu.map((item) => {
                const { label, href, children } = item;
                const look = "relative flex h-full items-center gap-1 px-3 font-medium hover:text-action xl:px-4";
                const here = within(item, path) && <span className="absolute inset-x-3 bottom-0 h-1 rounded-t-full bg-pipe xl:inset-x-4" aria-hidden />;
                return (
                  <li key={label} className="relative" onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(children && label)}>
                    {children ? (
                      <button
                        type="button"
                        aria-expanded={open === label}
                        className={look}
                        // Hover has already opened it for a mouse, so only keyboard and touch toggle.
                        onClick={(event) => (event.nativeEvent as PointerEvent).pointerType !== "mouse" && setOpen(open === label ? undefined : label)}
                      >
                        {label}
                        <ChevronDown className={`size-4 transition-transform ${open === label ? "rotate-180" : ""}`} aria-hidden />
                        {here}
                      </button>
                    ) : (
                      <Link href={href} aria-current={path === href ? "page" : undefined} className={look}>
                        {label}
                        {here}
                      </Link>
                    )}
                    {children && open === label && (
                      <ul className="absolute left-0 top-full w-84 rounded-br-[2.75rem] border border-steel bg-floor p-3 shadow-[0_24px_48px_-24px_rgb(6_55_58/0.35)]">
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={() => setOpen(undefined)} aria-current={path === child.href ? "page" : undefined} className="group block rounded-lg px-4 py-3 hover:bg-panel">
                              <span className="block font-semibold group-hover:text-action">{child.label}</span>
                              <span className="small block text-muted">{isClosed(child) ? "Coming soon" : child.note}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <WelcomeVoice />
            <ThemeToggle />
            <Link href="/contact" className="needs-network btn btn-primary ml-2 hidden min-h-11 whitespace-nowrap px-5 py-2 text-base xl:inline-flex">
              Send an enquiry
            </Link>
          </div>
        </div>
      </header>

      {/* The menu below 1024px. A native dialog, so the browser traps focus, closes it on Escape and with Android's back button, and hides the page from screen readers. */}
      <dialog ref={sheet} aria-label="Menu" className="menu" onClick={(event) => event.target === event.currentTarget && close()}>
        <div className="flex min-h-full flex-col px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-[env(safe-area-inset-top)]">
          <div className="flex h-(--bar) shrink-0 items-center justify-between">
            <Logo className="h-11 w-auto" />
            <button type="button" onClick={close} aria-label="Close menu" className="-mr-3 grid size-12 place-items-center">
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <div className="mt-3">
            <QuickSearch onPick={close} />
          </div>
          <nav aria-label="Main" className="mt-4">
            <ul>
              {menu.map(({ label, href, children }) => (
                <li key={label} className="border-b border-steel py-3">
                  {children && <p className="small pt-1 text-muted">{label}</p>}
                  <ul>
                    {(children ?? [{ label, href }]).map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={close} aria-current={path === link.href ? "page" : undefined} className="flex min-h-11 items-center justify-between gap-3 font-plate text-lg font-semibold leading-tight current:text-action">
                          {link.label}
                          {isClosed(link) && <span className="text-sm font-normal text-muted">Soon</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/contact" onClick={close} className="btn btn-primary mt-6">
            Send an enquiry
          </Link>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link inline-flex min-h-11 items-center">
              Call us
            </a>
            <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">
              Email us
            </a>
          </p>
          <fieldset className="mt-3">
            <legend className="font-semibold">Theme</legend>
            <div className="mt-2 grid grid-cols-3 overflow-hidden rounded-full border border-control text-center">
              {THEMES.map(([value, label]) => (
                <label key={value} className="small grid min-h-11 cursor-pointer place-items-center px-1 leading-tight has-checked:bg-action has-checked:font-semibold has-checked:text-on-action has-focus-visible:underline">
                  <input
                    type="radio"
                    name="theme"
                    className="sr-only"
                    checked={theme === value}
                    onChange={() => {
                      setChoice(value);
                      setTheme(value);
                    }}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <AddToHome className="mt-4" />
        </div>
      </dialog>
    </>
  );
}
