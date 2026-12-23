// Lets Node run the site's TypeScript as it is: "@/" means src, and imports leave out ".ts". Tests run as the staging website.
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

Object.assign(process.env, { NEXT_PUBLIC_APP_ENV: "staging", NEXT_PUBLIC_SITE_URL: "https://staging.example.com" });

registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("@/")) name = pathToFileURL(`src/${name.slice(2)}`).href;
    else if (!name.startsWith(".")) return next(name, context);
    return next(/\.\w+$/.test(name) ? name : `${name}.ts`, context);
  },
});
