import { useEffect } from "react";

type Event = "product_search" | "quote_click" | "document_request" | "generate_lead" | "whatsapp_click" | "phone_click" | "email_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Counts something a visitor did. Does nothing until analytics has been set up and the visitor has allowed it. Never pass personal details. */
export const track = (name: Event, details?: Record<string, string | number>) => window.gtag?.("event", name, details);

/** Counts a product search once typing has stopped. Anything that could be an email address or a phone number is left out. */
export function useSearchCount(query: string, results: number) {
  useEffect(() => {
    const term = query.trim().toLowerCase();
    if (term.length < 3) return;
    const personal = term.includes("@") || /^\+|^\d{10,}$/.test(term);
    const timer = setTimeout(() => track("product_search", { results, ...(!personal && { search_term: term.slice(0, 60) }) }), 1200);
    return () => clearTimeout(timer);
  }, [query, results]);
}
