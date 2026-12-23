import { sample } from "@/lib/sample";

export const contact = {
  title: "Contact us",
  lead: "Tell us which material you need and what it has to do. A technical question goes to a technical person.",
  hours: sample("Monday to Saturday, 9:30 to 18:30, India (UTC+5:30)"),
  /** The keys are used in links, as in /contact?about=audit. */
  topics: {
    material: "A material we make",
    technical: "A technical question",
    documents: "Documents for a material",
    development: "Development or a trial batch",
    audit: "An audit or a visit",
    careers: "Working here",
    other: "Something else",
  },
};
