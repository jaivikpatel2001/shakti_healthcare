# Animation guidelines

Motion here explains something: where a batch is, what opened, which region is selected. Most sections stay still. The pointer, click effects and 404 page have their own guide: [interaction-guidelines.md](interaction-guidelines.md).

## Who does what

| Tool | Job | Where |
| --- | --- | --- |
| CSS | Load and hover effects, accordion, photo settle, map zoom | `globals.css`, sections |
| GSAP ScrollTrigger | Effects tied to scroll position | Hero, Manufacturing, CountUp, `useScrolledPast` |
| Motion | Menu panels entering and leaving, the capsule in the phone bar | Header, `MobileNav` |
| 2D canvas | Click effects and the 404 molecule | `lib/atoms.ts` |
| Lenis | Smooth scrolling, driven by GSAP's clock | `SmoothScroll` |
| Three.js | Molecules in the hero and the explorer | `components/three` |
| Lottie | Preloader and one ambient loop | `Preloader`, `Loop` |

Never let GSAP and Motion control the same element.

## What moves

1. **Preloader:** a molecule comes together on every page load. Three seconds at most.
2. **Hero:** scrolling plays the film: powder, dish, crystals, molecules, logo. The page scrolls normally throughout.
3. **Molecule explorer:** turns when dragged or with the arrow keys.
4. **Manufacturing:** the ribbon fills and the photo changes across four stages.
5. **Quality:** the one-peak chart draws itself.
6. **Figures:** count up once.
7. **Sustainability:** a slow ripple on desktop, the only endless loop on the page.
8. **Photos:** settle from 112% to 100% as they enter, where the browser supports scroll-driven CSS.

## Rules

- Interface feedback takes 200 to 300ms. Reveals take 600 to 1000ms. Ease with `--ease`.
- Animate `transform`, `opacity` and `clip-path`. The accordion's grid rows are the one exception.
- Import from `@/lib/gsap`, use `useGSAP`, and wrap effects in `gsap.matchMedia()` so they clean up after themselves.
- No scroll listeners on `window`. Use ScrollTrigger.
- The pinned chapter needs 1024px of width, 608px of height and motion allowed. That condition lives in two places that must match: `STAGE` in `lib/gsap.ts` and `stage` in `globals.css`.
- Write clip-path values for GSAP in full. Browsers shorten them, and GSAP then animates the wrong corners.

## Reduced motion

With "reduce motion" on, there is no preloader, film, loop, drawn pointer or click effect. The hero shows still pictures with the same words. Lenis is off, the manufacturing chapter becomes a normal list, numbers show their final value and transitions are instant. Nothing is hidden.
