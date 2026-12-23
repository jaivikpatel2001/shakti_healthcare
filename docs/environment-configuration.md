# Environments and their settings

The website runs in three places. The same code runs in each, and a few settings tell it where it is.

| | Your computer | Staging | Live website |
| --- | --- | --- | --- |
| Git branch | Any | `staging` | `main` |
| Vercel environment | None | Preview | Production |
| Pages | All open | Only those set to `true` | The launch page until the opening, then only those set to `true` |
| Search engines | Blocked | Always blocked | Allowed after the opening |
| Stand-in photo labels | Shown | Shown until `site.draft` is `false` | Shown until `site.draft` is `false` |
| Works offline | No | Yes | Yes |

## Settings

| Name | Your computer | Staging | Live website | Needed |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_ENV` | `development` | `staging` | `production` | Yes |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://staging.shaktihealthcare.com` | `https://shaktihealthcare.com` | Yes |
| `NEXT_PUBLIC_LAUNCH_AT` | Empty | Empty | The opening, such as `2030-01-31T10:00:00+05:30` | Before the opening |
| `NEXT_PUBLIC_LAUNCH_TIMEZONE` | Empty | Empty | Empty means `Asia/Kolkata` | No |
| `NEXT_PUBLIC_LAUNCH_EXPERIENCE` | Empty | Empty | `false` leaves out ribbon and confetti | No |
| `NEXT_PUBLIC_LAUNCH_PREVIEW` | Empty | Empty | `true` lets anyone open `/launch` on the live website | No |
| `LAUNCH_OVERRIDE` | Empty | Empty | `open` or `hold`, for emergencies | No |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Empty | Empty | Digits only, with country code. Empty: the number of the launch page | No |
| `NEXT_PUBLIC_GA_ID` | Empty | Empty | Google Analytics ID | No |
| `GOOGLE_SITE_VERIFICATION` | Empty | Empty | Search Console code | No |

`npm run dev` works without any settings. The launch settings are explained in [launch.md](launch.md).

**Every name that starts with `NEXT_PUBLIC_` can be read by visitors.** Never put a password, key or token in one. This website needs no secrets today.

## On your computer

```powershell
Copy-Item .env.example .env.local
```

Git ignores `.env.local`. Only `.env.example` is shared, and it holds no real values.

To see the staging version on your computer:

```powershell
$env:NEXT_PUBLIC_APP_ENV = "staging"; npm run build; npm start
```

Close that terminal afterwards, because it keeps the setting.

## On Vercel

The project, branches and domains are in [deployment.md](deployment.md).

1. Open the project, then **Settings**, **Environment Variables**.
2. Add the name and value.
3. Tick only the right environment: **Preview** for staging, **Production** for the live website.
4. **Deploy again.** Settings are fixed when the site is built, so a running website does not notice a change.

## Safety checks

[src/config/environment.ts](../src/config/environment.ts) is the only file that reads these settings. It stops the build with a plain message when:

- `NEXT_PUBLIC_APP_ENV` or `NEXT_PUBLIC_SITE_URL` is missing on a server
- a value has the wrong form, such as an address without `https://`
- Vercel builds one environment while the setting names another

The second and third matter most: without them, one forgotten setting could show every page to visitors.

## How search engines are kept out

Staging is blocked in three ways: `robots.txt`, a tag in every page, and a response header on every file. On the live website the launch page carries the same tag and header until the opening. `robots.txt` stays open there, because a search engine has to read the page to see the tag.

## Security headers

Every response tells the browser not to guess file types, not to allow the camera, microphone or location, not to pass full addresses to other sites, and not to let another website show this one in a frame. They are in [next.config.ts](../next.config.ts).

There is no full content security policy yet. It would need a new code for every request, which means giving up ready-built pages.

Stand-in photographs come straight from `images.unsplash.com`. Remove that entry from `next.config.ts` once the company's own photos are in `public/images`.
