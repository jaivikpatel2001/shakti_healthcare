/** The only file that reads environment variables. What each one is for: docs/environment-configuration.md. */

const NAMES = ["development", "staging", "production"] as const;
export type EnvironmentName = (typeof NAMES)[number];

type Values = Partial<Record<
  "NODE_ENV" | "VERCEL_ENV" | "NEXT_PUBLIC_APP_ENV" | "NEXT_PUBLIC_SITE_URL" | "NEXT_PUBLIC_GA_ID" | "NEXT_PUBLIC_WHATSAPP_NUMBER" | "GOOGLE_SITE_VERIFICATION",
  string
>>;

/** Checks every value and stops with a list of what is wrong, so a badly set up website is never built. */
export function readEnvironment(values: Values) {
  const problems: string[] = [];
  const get = (key: keyof Values) => values[key]?.trim() ?? "";
  const given = get("NEXT_PUBLIC_APP_ENV");
  const vercel = get("VERCEL_ENV");

  // Only `npm run dev` may do without it. A build that guessed "development" would open every page to visitors.
  const local = given ? given === "development" : get("NODE_ENV") === "development";
  const name = NAMES.find((option) => option === given) ?? "development";
  if (!given && !local) problems.push(`NEXT_PUBLIC_APP_ENV is missing. Set it to ${NAMES.join(", ")}.`);
  if (given && given !== name) problems.push(`NEXT_PUBLIC_APP_ENV is "${given}". It must be ${NAMES.join(", ")}.`);
  if (vercel && given && (name === "development" || (name === "production") !== (vercel === "production")))
    problems.push(`NEXT_PUBLIC_APP_ENV is "${name}", but Vercel is building its ${vercel} environment.`);

  let url = get("NEXT_PUBLIC_SITE_URL").replace(/\/+$/, "");
  if (!url && local) url = "http://localhost:3000";
  if (!url) problems.push("NEXT_PUBLIC_SITE_URL is missing. Set it to the public address, such as https://www.example.com.");
  else if (!/^(https:\/\/[^/\s]+|http:\/\/localhost(:\d+)?)$/.test(url))
    problems.push(`NEXT_PUBLIC_SITE_URL is "${url}". It must start with https:// and hold no page after the domain.`);

  const analytics = get("NEXT_PUBLIC_GA_ID");
  if (analytics && !/^G-[A-Z0-9]+$/.test(analytics)) problems.push(`NEXT_PUBLIC_GA_ID is "${analytics}". It must look like G-XXXXXXXXXX, or be empty.`);

  const whatsapp = get("NEXT_PUBLIC_WHATSAPP_NUMBER");
  if (whatsapp && !/^\d{8,15}$/.test(whatsapp)) problems.push(`NEXT_PUBLIC_WHATSAPP_NUMBER is "${whatsapp}". Use digits only, with the country code, or leave it empty.`);

  if (problems.length) throw new Error(`Environment variables need attention:\n- ${problems.join("\n- ")}\nSee docs/environment-configuration.md.`);
  return { name, url, analytics, whatsapp, searchConsole: get("GOOGLE_SITE_VERIFICATION"), built: get("NODE_ENV") === "production" };
}

// Next.js copies NEXT_PUBLIC_ values into the browser's files only where the full name is written out, so each one is spelled here.
export const environment = readEnvironment({
  NODE_ENV: process.env.NODE_ENV,
  VERCEL_ENV: process.env.VERCEL_ENV,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  GOOGLE_SITE_VERIFICATION: process.env.GOOGLE_SITE_VERIFICATION,
});
