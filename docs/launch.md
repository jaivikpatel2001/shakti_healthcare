# The opening of the live website

Until the opening, the live website shows one page on every address: the launch page. At the set moment it opens by itself. Nobody has to press anything, and no new version has to be published.

The Shakti Healthcare page: a microscope slide on which crystals grow into the numbers. At the opening the slide becomes the round window of a reactor, with a printed ribbon across it.

## What visitors see

| | Before the opening | At the moment | Afterwards |
| --- | --- | --- | --- |
| Live website, home address | Launch page with the countdown | The ribbon rolls out over the glass and is cut, then "Officially launched." | The website |
| Live website, any other address | Leads to the launch page | The same | The website |
| Staging | The pages that are `true` | The same | The same |
| Your own computer | Every page | The same | The same |

Somebody who comes later, or refreshes, gets the website at once. The ribbon is never shown twice.

## Set the date

On Vercel, for **Production**, add:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_LAUNCH_AT` | Date, time and offset: `2030-01-31T10:00:00+05:30`. This is only an example |
| `NEXT_PUBLIC_LAUNCH_TIMEZONE` | Empty means `Asia/Kolkata` |
| `NEXT_PUBLIC_LAUNCH_EXPERIENCE` | `false` leaves out the ribbon and the confetti. Empty means `true` |
| `NEXT_PUBLIC_LAUNCH_PREVIEW` | `true` lets anyone open `/launch` on the live website. Empty means `false` |
| `LAUNCH_OVERRIDE` | Normally empty. See below |

Then **deploy again**: settings are fixed when the site is built.

`+05:30` is Indian time. A date without its offset stops the build, because every server would read it differently. **Without a date there is no countdown and the website stays closed.** The page then says that the website is being upgraded and shows the number to call or to write to on WhatsApp: `phone` in [src/content/launch.ts](../src/content/launch.ts).

This website has its own date. The other Shakti website has another one, in its own Vercel project.

## Before the date arrives

The website opens only when all three are true:

1. The time has come.
2. `home` is `true` in `src/config/page-visibility.ts`.
3. `site.draft` is `false` in `src/config/site.ts`.

The third is a safety lock. **While the content still holds samples, the website stays closed even after the countdown has ended**, and visitors read "We open in a moment." So replace the samples and publish that version before the date.

Pages that are still `false` show "coming soon" after the opening.

## Emergency switch

`LAUNCH_OVERRIDE` on Vercel, then deploy again:

- `hold`: stay closed, whatever the date says.
- `open`: open now, whatever the date and `site.draft` say.
- Empty: follow the date.

To move the opening, change `NEXT_PUBLIC_LAUNCH_AT` and deploy again.

## Rehearse it

On staging or on your own computer:

- `/launch` shows the launch page as it is now.
- `/launch?seconds=10` counts down from ten and plays the whole opening.

The live website ignores both, unless `NEXT_PUBLIC_LAUNCH_PREVIEW` is `true`.

## Sound

Silent, unless a visitor presses "Turn on sound". Browsers do not allow anything else.

## Check it

```powershell
npm run check:seo -- https://the-address
```

While the website is closed this proves that no address shows anything but the launch page. After the opening it checks every page.

`npm test` checks the rules: not a millisecond early, never without a date, never with samples.

## Where things are

| | File |
| --- | --- |
| All rules | [src/config/launch.ts](../src/config/launch.ts) |
| What stands before every page | [src/proxy.ts](../src/proxy.ts) |
| Texts | [src/content/launch.ts](../src/content/launch.ts) |
| The page, the ribbon and the sound | [src/components/launch](../src/components/launch) |

Visitors with "reduced motion" switched on skip the ribbon and see the last picture. The countdown uses the server's clock, so a wrong clock on a visitor's computer does no harm.
