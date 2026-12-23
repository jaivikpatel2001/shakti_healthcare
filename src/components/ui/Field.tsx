import type { ComponentProps } from "react";

type Props = { label: string; className?: string } & Omit<ComponentProps<"input">, "name" | "className">;

/** One labelled line of a form. The label doubles as the field's name in the prepared email. */
export const Field = ({ label, className = "", required, ...input }: Props) => (
  <label className={`block ${className}`}>
    <span className="font-semibold">{label}</span>
    {!required && <span className="text-muted"> (optional)</span>}
    <input name={label} required={required} maxLength={120} className="field" {...input} />
  </label>
);

/** Longer text would not fit in the address of a prepared email, hence the limit. */
export const Message = ({ label, className = "" }: { label: string; className?: string }) => (
  <label className={`block ${className}`}>
    <span className="font-semibold">{label}</span>
    <span className="text-muted"> (optional)</span>
    <textarea name={label} rows={5} maxLength={1000} className="field" />
  </label>
);
