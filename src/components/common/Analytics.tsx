"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { environment } from "@/config/environment";
import { track } from "@/lib/track";

/** Google Analytics loads only when this is set and the visitor has said yes. Empty: no notice, no script, nothing. */
const ID = environment.analytics;
const CHOICE = "analytics";
const ASK = "analytics-ask";

/** Counts contact links wherever they are, so no button needs its own code. */
function count(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!link) return;
  if (link.protocol === "tel:") track("phone_click");
  else if (link.protocol === "mailto:") track("email_click");
  else if (link.hostname === "wa.me") track("whatsapp_click");
  else if (link.pathname === "/contact" && /quote/i.test(link.textContent)) track("quote_click");
}

function start(id: string) {
  window.dataLayer ??= [];
  window.gtag ??= function () {
    // Google's script needs the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
}

function stop() {
  delete window.gtag;
  for (const name of document.cookie.split("; ").map((cookie) => cookie.split("=")[0]).filter((name) => name.startsWith("_ga")))
    for (const domain of ["", ...location.hostname.split(".").map((_, i, parts) => `;domain=${parts.slice(i).join(".")}`)])
      document.cookie = `${name}=;max-age=0;path=/${domain}`;
}

export function Analytics() {
  const [choice, setChoice] = useState<"yes" | "no" | "ask">();

  useEffect(() => {
    if (!ID) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CHOICE);
    } catch {
      // Storage can be blocked. Asking on every page would be a nuisance, so nothing is counted.
      saved = "no";
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice exists only in the browser
    setChoice(saved === "yes" || saved === "no" ? saved : "ask");
    const ask = () => setChoice("ask");
    addEventListener(ASK, ask);
    return () => removeEventListener(ASK, ask);
  }, []);

  useEffect(() => {
    if (!ID || choice !== "yes") return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${ID}`] = false;
    start(ID);
    addEventListener("click", count, { capture: true });
    return () => {
      (window as unknown as Record<string, unknown>)[`ga-disable-${ID}`] = true;
      removeEventListener("click", count, { capture: true });
      stop();
    };
  }, [choice]);

  if (!ID) return null;
  if (choice === "yes") return <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="lazyOnload" />;
  if (choice !== "ask") return null;

  const answer = (value: "yes" | "no") => {
    try {
      localStorage.setItem(CHOICE, value);
    } catch {
      // Storage can be blocked; the answer still counts for this visit.
    }
    setChoice(value);
  };
  return (
    <section
      aria-labelledby="analytics-title"
      className="consent fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+var(--bar)+0.75rem)] z-40 max-w-md rounded border border-control bg-paper p-5 sm:left-6 sm:right-auto lg:bottom-6"
    >
      <h2 id="analytics-title" className="font-semibold">
        May we count your visit?
      </h2>
      <p className="mt-1.5 text-[0.9375rem] text-muted">
        Google Analytics would tell us which pages help. It sets cookies, and we never send it your name, email or message.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {/* Equal weight on purpose: saying no is as easy as saying yes. */}
        <button type="button" onClick={() => answer("no")} className="btn btn-line">
          No thanks
        </button>
        <button type="button" onClick={() => answer("yes")} className="btn btn-line">
          Allow
        </button>
      </div>
    </section>
  );
}

/** Reopens the question from the footer. */
export const AnalyticsChoice = ({ className }: { className: string }) =>
  ID ? (
    <button type="button" onClick={() => dispatchEvent(new Event(ASK))} className={className}>
      Analytics choice
    </button>
  ) : null;
