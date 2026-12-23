"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { mailto } from "@/config/site";
import { track } from "@/lib/track";
import { quality } from "@/content/home";
import { usePrefill } from "@/lib/usePrefill";

/** Turns the ticked documents into a prefilled email. Nothing is stored or sent from the site. */
export function DocumentRequest() {
  // On the homepage and the quality page, and Next can keep both in the document, so no fixed ids.
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [error, setError] = useState(false);
  usePrefill(form);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const documents = data.getAll("document");
    setError(documents.length === 0);
    if (documents.length === 0) return;
    track("document_request", { documents: documents.length });
    location.href = mailto(
      "Document request",
      `Product or CAS number: ${data.get("product")}\n\nPlease send:\n${documents.map((d) => `- ${d}`).join("\n")}\n\nCompany:\nCountry:\n`,
    );
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="bg-mist p-6 sm:p-10 lg:sticky lg:top-24">
      <h3 className="subhead">Build your approval file</h3>
      <p className="mt-2 text-muted">Tick the documents you need and we will prepare the request as an email.</p>

      <label htmlFor={`${id}-product`} className="mt-8 block font-semibold">
        Product or CAS number
      </label>
      <input
        id={`${id}-product`}
        name="product"
        autoComplete="off"
        className="mt-2 h-12 w-full rounded border border-control bg-paper px-3.5"
      />

      <fieldset className="mt-8" aria-describedby={error ? `${id}-error` : undefined}>
        <legend className="font-semibold">Documents</legend>
        <ul className="mt-2">
          {quality.documents.map((document) => (
            <li key={document.name}>
              <label className="flex cursor-pointer gap-3.5 py-2.5">
                <input
                  type="checkbox"
                  name="document"
                  value={document.name}
                  onChange={() => setError(false)}
                  className="mt-1 size-5 shrink-0 accent-action"
                />
                <span>
                  {document.name}
                  <span className="block text-[0.9375rem] leading-snug text-muted">{document.text}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <p id={`${id}-error`} role="alert" className="min-h-7 pt-1 font-semibold text-[#b3261e] dark:text-[#ffb4ab]">
        {error && "Tick at least one document."}
      </p>
      <button type="submit" className="btn btn-primary mt-3">
        Prepare request
      </button>
      <p className="mt-6 max-w-sm text-[0.9375rem] text-muted">{quality.documentsNote}</p>
    </form>
  );
}
