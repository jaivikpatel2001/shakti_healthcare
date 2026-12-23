# Deployment

**Only the `staging` branch is deployed. There is no live website yet.**

| | |
| --- | --- |
| Host | Vercel, project `shakti-pharma`, free plan |
| Code | GitHub, `jaivikpatel2001/shakti_pharma_and_chemicals` |
| Staging | https://shaktipharma.vercel.app, open to everyone who has the address |
| Live website | Not published. Comes from `main` |
| Domain | None yet. The staging address is a free one from Vercel, set under **Domains** and connected to the `staging` branch |

## How it updates

Every push to `staging` starts a build on Vercel. After two or three minutes the staging address shows the new version. If the build fails, the old version stays.

Builds: open the project on Vercel, then **Deployments**. Click one to read its log.

## Settings on Vercel

| Name | Environment | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_ENV` | Preview | `staging` |
| `NEXT_PUBLIC_SITE_URL` | Preview | The staging address above |

**Only the `staging` branch is built.** This rule is on Vercel under **Settings**, **Build and Deployment**, **Ignored Build Step**: `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ]`. Every other branch is skipped, `main` too.

Production has no settings on purpose. **The build refuses to publish a live website until they are set**, so a push to `main` cannot put anything online by accident. What each setting means: [environment-configuration.md](environment-configuration.md).

## Publish the live website

When the launch checklist below is done:

1. On Vercel, set **Ignored Build Step** back to **Automatic**. Otherwise `main` is skipped.
2. Add for **Production** only: `NEXT_PUBLIC_APP_ENV` = `production` and `NEXT_PUBLIC_SITE_URL` = the real address.
3. Add the real `NEXT_PUBLIC_WHATSAPP_NUMBER`, and if wanted `NEXT_PUBLIC_GA_ID` and `GOOGLE_SITE_VERIFICATION`.
4. Connect the domain under **Settings**, **Domains**.
5. Follow [release-workflow.md](release-workflow.md).

The free plan is for personal, non-commercial use. A company website needs the Pro plan before launch.

## Another host

Any host with Node 20.9 or newer works: `npm ci`, `npm run build`, `npm start`, with the settings above.

## Launch checklist

- [ ] The client has approved all copy, especially manufacturing and quality
- [ ] `site.draft` is `false` in `src/config/site.ts`
- [ ] The right pages are open in `src/config/page-visibility.ts`, including the privacy policy and terms
- [ ] `npm run check:content` and `npm test` pass
- [ ] `npm run lint` and `npm run build` pass
- [ ] `npm run check:seo -- https://the-live-address` passes
- [ ] The site installs on a real Android phone and iPhone, and a visited page opens in airplane mode
- [ ] A lawyer has checked the analytics notice, if analytics is on
- [ ] The Unsplash entry is removed from `next.config.ts`
- [ ] Email, phone and WhatsApp links are tested on a real phone
- [ ] A lawyer has checked the privacy policy and terms
- [ ] Lighthouse is re-run on the live address
- [ ] The sitemap is submitted in Google Search Console
