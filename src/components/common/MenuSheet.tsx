"use client";

import { Mail, MessageCircle, Phone, Plus, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/config/navigation";
import { site, whatsappUrl } from "@/config/site";
import { AddToHome } from "@/components/pwa/AddToHome";
import { readTheme, setTheme, type Theme } from "@/lib/theme";

/** It brings the whole product list with it, so it stays out of the browser while the product pages are closed. */
const QuickSearch = dynamic(() => import("@/components/ui/QuickSearch").then((file) => file.QuickSearch));

const ID = "menu";
const THEMES: [Theme, string][] = [["light", "Light"], ["dark", "Dark"], ["auto", "Same as device"]];

/** Opens the sheet with the group of the current page unfolded. */
export function openMenu(path: string) {
  const sheet = document.getElementById(ID) as HTMLDialogElement;
  for (const group of sheet.querySelectorAll("details")) group.open = [...group.querySelectorAll("a")].some((link) => link.pathname === path && !link.hash);
  sheet.showModal();
}

/**
 * The menu below 1280px. A native dialog, so the browser traps focus, closes it on Escape and with Android's back button,
 * and hides the page from screen readers. The groups are native too: `name` keeps one open at a time.
 */
export function MenuSheet({ navigation, search }: { navigation: NavItem[]; search: boolean }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const [theme, setChoice] = useState<Theme>("light");
  const close = () => sheet.current!.close();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice exists only in the browser
    setChoice(readTheme());
    const system = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => readTheme() === "auto" && setTheme("auto");
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  /** Pulling the top edge down closes the sheet. An extra: the button, Escape and a tap outside do the same. */
  const pull = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("button")) return;
    const view = sheet.current!;
    const start = event.clientY;
    let by = 0;
    const move = (e: PointerEvent) => {
      by = Math.max(0, e.clientY - start);
      view.style.cssText = `translate: 0 ${by}px; transition: none`;
    };
    const end = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", end);
      removeEventListener("pointercancel", end);
      view.style.cssText = "";
      if (by > 90) close();
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
  };

  return (
    <dialog ref={sheet} id={ID} aria-label="Menu" data-lenis-prevent className="sheet" onClick={(event) => event.target === event.currentTarget && close()}>
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
        <div onPointerDown={pull} className="flex shrink-0 touch-none items-center justify-between px-5 pb-2 pt-4">
          <h2 className="subhead">Menu</h2>
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center rounded hover:bg-mist">
            <X className="size-6" aria-hidden />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
          {search && <QuickSearch onPick={close} />}

          <nav aria-label="All pages" className={search ? "mt-5" : ""}>
            <ul className="border-b border-rule">
              {navigation.map((item) => (
                <li key={item.label} className="border-t border-rule">
                  {item.children ? (
                    <details name="menu" className="group">
                      <summary className="subhead flex min-h-14 items-center justify-between">
                        {item.label}
                        <Plus className="size-5 text-muted transition-transform duration-240 group-open:rotate-135" aria-hidden />
                      </summary>
                      <ul className="pb-3">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} onClick={close} className="flex min-h-11 items-center text-muted">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href} onClick={close} className="subhead flex min-h-14 items-center">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/contact" onClick={close} className="btn btn-primary">
              Request a quote
            </Link>
            <Link href="/quality#documents" onClick={close} className="btn btn-line">
              Request documents
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6">
            {[
              { label: "Phone", href: `tel:${site.phone.replace(/\s/g, "")}`, icon: Phone },
              { label: "Email", href: `mailto:${site.email}`, icon: Mail },
              { label: "WhatsApp", href: whatsappUrl, icon: MessageCircle },
            ].map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} className="flex min-h-11 items-center gap-2 font-semibold">
                  <Icon className="size-5 text-action" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {site.draft && <p className="text-[0.9375rem] text-muted">Sample contact details, to be replaced.</p>}

          <fieldset className="mt-5">
            <legend className="font-semibold">Theme</legend>
            <div className="mt-2 grid grid-cols-3 rounded border border-control text-center">
              {THEMES.map(([value, label]) => (
                <label key={value} className="grid min-h-11 cursor-pointer place-items-center px-1 text-[0.9375rem] leading-tight has-checked:bg-action has-checked:font-semibold has-checked:text-on-action has-focus-visible:outline-2">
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

          <AddToHome className="mt-5" />
        </div>
      </div>
    </dialog>
  );
}
