import { opening } from "../content/launch";
import { sample } from "../lib/sample";
import { environment } from "./environment";

/**
 * Company facts used across the whole site.
 * A value inside sample() was made up. Replace it here and every header, footer, button and link picks it up.
 */
export const site = {
  name: "Shakti Healthcare",
  url: environment.url,
  description: "Manufacturer of pharmaceutical raw materials: active ingredients, intermediates and mineral salts.",

  /** While true: stand-in photos are tagged, the footer says the details are samples, search engines are kept out. */
  draft: true,

  /** Samples that can reach nobody: .example is reserved, and no Indian line starts with zeros. */
  email: sample("enquiries@shaktihealthcare.example"),
  phone: sample("+91 79 0000 1234"),
  /** The real number from the launch page, unless NEXT_PUBLIC_WHATSAPP_NUMBER names another. */
  whatsapp: environment.whatsapp || opening.phone.replace(/\D/g, ""),
  address: sample("Plot 24, Sample Industrial Estate, Ahmedabad 380000, Gujarat, India"),
  social: [{ label: "LinkedIn", href: sample("https://www.linkedin.com/") }],
};

/** Search engines may list the live website once it holds real facts, and never the staging one. */
export const searchable = environment.name === "production" && !site.draft;

/** Opens a prefilled email. Until the company supplies an address it goes to the sample one, which reaches nobody. */
export const mailto = (subject: string, body: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}, I have a question about `)}`;
