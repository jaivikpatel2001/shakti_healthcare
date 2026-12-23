"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/config/site";
import { glide } from "@/lib/scroll";

/** Two round buttons in the corner: WhatsApp in a fixed place, and under it the way back up, with a ring that fills as the page is read. */
export function Shortcuts() {
  const [far, setFar] = useState(false);

  useEffect(() => {
    const update = () => setFar(scrollY > 700);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <aside aria-label="Shortcuts" className="shortcuts needs-network fixed bottom-[calc(var(--dock)+1rem)] right-4 z-30 grid gap-3 lg:right-5">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="whatsapp grid size-13 place-items-center rounded-full border-2 border-white bg-[#0a6f66] text-white shadow-[0_6px_20px_rgb(6_55_58/0.35)] transition-[background-color,scale] duration-200 hover:scale-106 hover:bg-[#07564f]"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      <button
        type="button"
        onClick={() => glide(0)}
        inert={!far}
        aria-label="Back to the top"
        className={`relative grid size-13 place-items-center rounded-full bg-floor text-ink shadow-[0_6px_20px_rgb(6_55_58/0.25)] transition duration-300 hover:text-action ${far ? "" : "translate-y-3 opacity-0"}`}
      >
        <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="3" aria-hidden>
          <circle cx="26" cy="26" r="24" stroke="var(--steel)" />
          <circle cx="26" cy="26" r="24" stroke="var(--pipe)" pathLength="1" className="read-ring" />
        </svg>
        <ArrowUp className="size-5" aria-hidden />
      </button>
    </aside>
  );
}
