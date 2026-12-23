# Deployment

| | Staging | Live website |
| --- | --- | --- |
| Address | https://staging.shaktihealthcare.com | https://shaktihealthcare.com |
| Branch | `staging` | `main` |
| Vercel environment | Preview | Production |
| Shows | The pages that are `true` | The launch page until the opening, then the pages that are `true` |
| Search engines | Blocked | Blocked until the opening |

Host: Vercel, project `shakti-healthcare`. Code: GitHub, `jaivikpatel2001/shakti_healthcare`. Each Shakti website has its own project, settings and domain; neither can change the other.

**State on 23 December 2026:** the project is set up on Vercel, but nothing is deployed yet. GitHub has no `main` branch, so Vercel treats `staging` as the live branch and refuses the staging domain. Do these steps in this order, and push nothing to `staging` before step 2 is done:

1. Push `main` to GitHub. The **Ignored Build Step** below stops Vercel from building it.
2. On Vercel: **Settings**, **Environments**, **Production**, set the branch to `main`.
3. **Settings**, **Domains**, add `staging.shaktihealthcare.com` for Preview, branch `staging`, and put the record it shows at GoDaddy.
4. **Settings**, **Deployment Protection**: with **Require Log In** on, only members of the Vercel team can open staging.
5. Push `staging`. The homepage is open there, the other pages say "coming soon".

## How it updates

Every push to `staging` updates the staging address after two or three minutes. Every merge into `main` updates the live website. If a build fails, the old version stays.

## Settings on Vercel

**Settings**, **Environment Variables**. Tick only the environment named here.

| Name | Preview | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_ENV` | `staging` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.shaktihealthcare.com` | `https://shaktihealthcare.com` |
| `NEXT_PUBLIC_LAUNCH_AT` | Empty | The opening, see [launch.md](launch.md) |

What each one means: [environment-configuration.md](environment-configuration.md). A build whose setting and Vercel environment disagree stops by itself.

**Only `staging` is built for now.** The rule is under **Settings**, **Build and Deployment**, **Ignored Build Step**: `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ]`. To publish the live website, change it to `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ] && [ "$VERCEL_GIT_COMMIT_REF" != "main" ]`.

## Domains

On Vercel under **Settings**, **Domains**:

| Domain | Goes to |
| --- | --- |
| `staging.shaktihealthcare.com` | Branch `staging` |
| `shaktihealthcare.com` | Production |
| `www.shaktihealthcare.com` | Redirects to `shaktihealthcare.com` |

Vercel named these records on 23 December 2026. They go in at GoDaddy, under **DNS** of the domain. They belong to this project only: never copy them to another website. HTTPS follows by itself once a record is right.

| When | Type | Name | Value |
| --- | --- | --- | --- |
| Now | `CNAME` | `staging` | Shown by Vercel when the domain is added, see the state above |
| When the live website is published | `A` | `@` | `216.198.79.1`, in place of every `A` record that is there now |
| When the live website is published | `CNAME` | `www` | `23366a8b83a18a4b.vercel-dns-017.com`, in place of the present one |

Do not change `@` and `www` earlier. Without a published live website, visitors would see an error page of Vercel.

There is no email on this domain at the moment. If it gets one later, leave its `MX` and `TXT` records alone.

## Publish the live website

1. Do the launch checklist below, as far as it is ready. The launch page may already be online without it: it shows no samples.
2. Add the Production settings from the table above.
3. Change the **Ignored Build Step**, so that `main` is built.
4. Merge `staging` into `main` and wait until the deployment is ready.
5. Change the `@` and `www` records at GoDaddy, as listed above.
6. Run `npm run check:seo -- https://shaktihealthcare.com`. It must say that the website is closed.

The free plan of Vercel is for personal, non-commercial use. A company website needs the Pro plan before launch.

## Launch checklist

- [ ] The date and time are set, see [launch.md](launch.md)
- [ ] The client has approved all copy
- [ ] Every sample is replaced and `npm run check:content` passes
- [ ] `site.draft` is `false` in `src/config/site.ts`
- [ ] The right pages are open in `src/config/page-visibility.ts`, including the privacy policy and terms
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] The Unsplash entry is removed from `next.config.ts`
- [ ] The opening is rehearsed on staging with `/launch?seconds=10`, on a real Android phone and iPhone too
- [ ] The site installs on a real phone, and a visited page opens in airplane mode
- [ ] Email, phone and WhatsApp links are tested on a real phone
- [ ] A lawyer has checked the privacy policy, the terms, and the analytics notice if analytics is on
- [ ] After the opening: `npm run check:seo -- https://shaktihealthcare.com` passes, Lighthouse is run, and the sitemap is submitted in Google Search Console

## Go back to an earlier version

On Vercel: **Deployments**, find the last good one, open its menu, **Instant Rollback**. Then undo the change in Git as well, or the next release brings it back.
