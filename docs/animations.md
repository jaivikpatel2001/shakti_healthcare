# Looping animations

Two small Lottie animations run on the homepage. Both are simple stand-ins that I drew in code. Two finished ones from LottieFiles are chosen and ready to replace them.

| Where | File now | Replacement | Author |
| --- | --- | --- | --- |
| Preloader | `public/animations/molecule.json` | [Molecule animation](https://lottiefiles.com/free-animation/molecule-animation-qBinvbbKFz) | ADK Group |
| Sustainability, desktop only | `public/animations/ripple.json` | [Ripple animation](https://lottiefiles.com/free-animation/ripple-animation-opF31ruad8) | Yogesh Pal |

## Why they are not in place yet

LottieFiles only lets signed-in people download. I did not create an account for you.

1. Sign in at LottieFiles and open each link above.
2. Choose **Download**, then **Lottie JSON**.
3. Save both files in `asset-source/animations/`.

I then fit them, recolour them to the brand teal, test them and add the licence file.

## Licence

Both are shown as free on LottieFiles, under the [Lottie Simple License](https://lottiefiles.com/page/license). It allows commercial use and changes. The same licence must stay with the files, so its text goes beside them as `public/animations/LICENSE.txt`. Naming the author is encouraged but not required.

## The preloader

- Shows on every page load and refresh.
- Stays about 1.5 seconds on a fast connection, then fades for 0.6 seconds. It covers the headline for that time.
- Leaves when the page has loaded and the molecule has come together once. It never stays longer than 3 seconds, even if the script fails.
- Does not show for visitors who ask for reduced motion or have data saver on.

| To change | Edit |
| --- | --- |
| How long the molecule needs | `ASSEMBLED` in `src/components/animations/Preloader.tsx` |
| The 3 second limit, fade and zoom | `.preloader` in `src/app/globals.css` |
| Who sees it | `data-loading` in the `firstPaint` script in `src/app/layout.tsx` |

## Adding a loop to a section

```tsx
<Loop src="/animations/ripple.json" className="absolute size-176 opacity-60" />
```

`Loop` takes the text colour around it, plays only while on screen, and is hidden from screen readers. With reduced motion or data saver, nothing is downloaded.

Use one only where it supports the meaning of the section. The other sections already move on scroll or show data, so they have none.

## Redrawing the stand-ins

```bash
node asset-source/animations/make.mjs
```

Run it from the project folder. It overwrites both files in `public/animations/`, so do not run it after the LottieFiles versions are in place.
