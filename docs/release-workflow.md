# From change to live website

```text
your computer  ->  staging  ->  main
all pages          client       visitors
```

**Today only `staging` is deployed.** The live website comes later.

## 1. Change

Work on your computer with `npm run dev`. Every page is open there.

Before pushing:

```powershell
npm test
```

```powershell
npm run lint
```

```powershell
npm run build
```

## 2. Show it to the client

Push to `staging`. Vercel builds it and updates the staging address by itself. If the build fails, the old version stays online.

What to send the client: [staging-client-review.md](staging-client-review.md).

## 3. Go live

Only after the client has approved staging, and the [launch checklist](deployment.md#launch-checklist) is done.

The first time, also do the steps in [Publish the live website](deployment.md#publish-the-live-website). Until then Vercel skips `main`.

1. Open a pull request on GitHub from `staging` to `main`.
2. Check the list of changes.
3. Merge it. Vercel updates the live website.
4. Run `npm run check:seo -- https://the-live-address`.

Never push to `main` directly.

## Go back to an earlier version

On Vercel: **Deployments**, find the last good one, open its menu, **Instant Rollback**. It takes seconds and needs no build.

- The free plan goes back one version only.
- After a rollback, new pushes to `main` no longer go live by themselves until you promote a version. This surprises people.
- Then undo the change in Git as well, or the next release brings it back.

## Undo a page

If one page is the problem, there is no need to roll back. Set it to `false` in `src/config/page-visibility.ts` and push.
