"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { mailto, site } from "@/config/site";
import { formText } from "@/lib/form-text";
import { track } from "@/lib/track";

type Props = { subject: string; button: string; children: ReactNode };

/**
 * Prepares an email in the visitor's own program. The site has no server to send it from, and keeps nothing.
 * Every field's `name` is its label in the email. A field called "Subject" becomes the subject line.
 * `data-from` fills a field from the address: /contact?about=audit, /contact?product=Budesonide.
 */
export function EmailForm({ subject, button, children }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  // Runs again whenever the visitor returns to the page, because Next keeps earlier pages alive.
  useEffect(() => {
    for (const [key, value] of new URLSearchParams(location.search)) {
      const field = [...form.current!.elements].find((element) => element.getAttribute("data-from") === key);
      if (field instanceof HTMLInputElement) field.value = value.slice(0, field.maxLength);
      const option = field instanceof HTMLSelectElement && [...field.options].find((item) => item.dataset.key === value);
      if (option) option.selected = true;
    }
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = formText(new FormData(event.currentTarget), subject);
    setDraft(`${text.subject}\n\n${text.body}`);
    setCopied(false);
    track("generate_lead");
    location.href = mailto(text.subject, text.body);
  };

  return (
    <form ref={form} onSubmit={submit} className="card p-6 sm:p-10">
      {children}
      <button type="submit" className="btn btn-primary mt-8">
        {button}
      </button>
      <p className="small mt-4 max-w-md text-muted">This opens your email program with everything filled in. Nothing is sent until you press send.</p>
      <div role="status">
        {draft && (
          <div className="mt-6 border-t border-steel pt-6">
            <p>
              <span className="font-semibold">Nothing opened?</span> Copy the text and send it to {site.email}.
            </p>
            <button type="button" onClick={() => navigator.clipboard.writeText(draft).then(() => setCopied(true), () => setCopied(false))} className="btn btn-line mt-4">
              {copied ? "Copied" : "Copy the text"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
