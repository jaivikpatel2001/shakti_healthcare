"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { mailto, site } from "@/config/site";
import { track } from "@/lib/track";
import { contact } from "@/content/contact";
import { usePrefill } from "@/lib/usePrefill";

const FIELDS = [
  { name: "product", label: "Product or CAS number" },
  { name: "quantity", label: "Quantity and grade" },
  { name: "country", label: "Destination country", autoComplete: "country-name" },
  { name: "company", label: "Company", autoComplete: "organization", required: true },
  { name: "name", label: "Your name", autoComplete: "name", required: true },
];
const box = "mt-2 w-full rounded border border-control bg-paper px-3.5 user-invalid:border-[#b3261e] dark:user-invalid:border-[#ffb4ab]";

/** Prepares an email in the visitor's own program. The site has no server to send it from, and keeps nothing. */
export function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  usePrefill(form);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = contact.subjects[data.get("about") as keyof typeof contact.subjects];
    const body = [
      ...FIELDS.filter(({ name }) => data.get(name)).map(({ name, label }) => `${label}: ${data.get(name)}`),
      ...(data.get("message") ? ["", `${data.get("message")}`] : []),
    ].join("\n");
    setDraft(`${subject}\n\n${body}`);
    setCopied(false);
    track("generate_lead");
    location.href = mailto(subject, body);
  };

  return (
    <form ref={form} onSubmit={submit} className="cut bg-mist p-6 sm:p-10">
      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-about`} className="font-semibold">
            What is it about?
          </label>
          <select id={`${id}-about`} name="about" className={`${box} h-12`}>
            {Object.entries(contact.subjects).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {FIELDS.map(({ label, required, ...field }) => (
          <div key={field.name} className={field.name === "product" ? "sm:col-span-2" : ""}>
            <label htmlFor={`${id}-${field.name}`} className="font-semibold">
              {label}
              {!required && <span className="font-normal text-muted"> (optional)</span>}
            </label>
            <input id={`${id}-${field.name}`} {...field} required={required} maxLength={120} className={`${box} h-12`} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className="font-semibold">
            Message<span className="font-normal text-muted"> (optional)</span>
          </label>
          {/* Longer text would not fit in the address of a prepared email. */}
          <textarea id={`${id}-message`} name="message" rows={5} maxLength={1000} className={`${box} py-3`} />
        </div>
      </div>
      <button type="submit" className="btn btn-primary mt-8">
        Prepare email
      </button>
      <p className="mt-4 max-w-md text-[0.9375rem] text-muted">
        This opens your email program with everything filled in. Nothing is sent until you press send.
      </p>
      <div role="status">
        {draft && (
          <div className="mt-6 border-t border-rule pt-6">
            <p>
              <span className="font-semibold">Nothing opened?</span> Copy the text and send it to {site.email}.
            </p>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(draft).then(() => setCopied(true), () => setCopied(false))}
              className="btn btn-line mt-4"
            >
              {copied ? "Copied" : "Copy the text"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
