import { site } from "@/config/site";

/** Marks a section whose facts are stand-ins. Gone once the site leaves draft. */
export function SampleNote({ className = "" }: { className?: string }) {
  return site.draft && <p className={`text-[0.9375rem] ${className}`}>Sample data, to be replaced with company facts.</p>;
}
