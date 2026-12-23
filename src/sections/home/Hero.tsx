"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mark, MARK } from "@/components/common/Logo";
import { Sky } from "@/components/common/Sky";
import { createFrames } from "@/components/media/frames";
import { along, scaleBar, SPANS, zoom } from "@/components/media/zoom";
import type { createLattice } from "@/components/three/molecule";
import { hero } from "@/content/home";
import { gsap, useGSAP } from "@/lib/gsap";

/** Each folder holds the film first, then the crystal lattice for screens that do not run it live. */
const LATTICE_FRAMES = 30;
const SETS = {
  wide: { folder: "/images/home/hero/sequence-wide", film: 120, width: 1600, height: 900, spans: SPANS.wide },
  tall: { folder: "/images/home/hero/sequence-tall", film: 60, width: 720, height: 1280, spans: SPANS.tall },
};

/** Scroll position (0 to 1 through the hero) against film time and lattice time. The film ends on a plain crystal face. */
const FILM = [[0.08, 0], [0.31, 0.56], [0.37, 0.56], [0.46, 0.8], [0.55, 0.9], [0.585, 1]];
const LATTICE = [[0.6, 0], [0.8, 0.58], [0.91, 1]];
const JOIN = 0.595;
const ORDERED = 0.6; // lattice time of the last pre-rendered frame

const range = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => from + i);
const picture = { alt: hero.opening, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
const wide = getImageProps({ ...picture, src: "/images/home/hero/range.webp", width: 1600, height: 900 }).props;
const tall = getImageProps({ ...picture, src: "/images/home/hero/range-tall.webp", width: 720, height: 1280 }).props;

/**
 * One continuous zoom from a mountain range to a molecule, played by the scrollbar. Frames of film on a canvas,
 * then a live 3D crystal on wide screens. With reduced motion, data saver or no JavaScript, the same scenes stack as stills.
 */
export function Hero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLCanvasElement>(null);
  const crystal = useRef<HTMLCanvasElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<keyof typeof SETS>();

  useEffect(() => {
    if (!("film" in document.documentElement.dataset)) return;
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    const update = () => setShape(portrait.matches ? "tall" : "wide");
    update();
    portrait.addEventListener("change", update);
    return () => portrait.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!shape) return;
      const set = SETS[shape];
      const frames = createFrames(film.current!, set.folder);
      const [bar, end, label] = ruler.current!.querySelectorAll<HTMLElement>("[data-part]");
      const total = set.film + LATTICE_FRAMES;
      let live = shape === "wide" && matchMedia("(min-width: 64rem)").matches;
      let lattice: ReturnType<typeof createLattice> | undefined;
      let progress = 0;
      let started = false;
      let gone = false;

      const draw = () => {
        const [t, s] = [along(FILM, progress), along(LATTICE, progress)];
        const molecules = live ? 0 : Math.round(Math.min(s / ORDERED, 1) * LATTICE_FRAMES);
        frames.show(progress < JOIN ? Math.round(t * (set.film - 1)) : set.film - 1 + molecules);

        const showing = !!lattice && progress >= JOIN;
        crystal.current!.style.visibility = showing ? "visible" : "hidden";
        if (showing) lattice!.render(s);

        // The plain crystal face hides a dive from micrometres to nanometres.
        const { clientWidth, clientHeight } = stage.current!;
        const filled = showing ? clientWidth : Math.max(clientWidth, (clientHeight * set.width) / set.height);
        const dive = gsap.utils.clamp(0, 1, (progress - 0.56) / 0.045);
        const nanometres = 3 + 3.2 * gsap.parseEase("sine.inOut")(Math.min(s * 2, 1));
        const { pixels, label: length } = scaleBar((zoom(t, set.spans).span ** (1 - dive) * (nanometres * 1e-6) ** dive) / filled, 140);
        bar.style.transform = `scaleX(${pixels})`;
        end.style.transform = `translateX(${pixels}px)`;
        if (label.textContent !== length) label.textContent = length;
      };

      const build = async () => {
        try {
          const [three, data] = await Promise.all([
            import("@/components/three/molecule"),
            fetch("/data/molecules/paracetamol.json").then((response) => response.json()),
          ]);
          if (gone) return;
          lattice?.dispose();
          const root = document.documentElement;
          lattice = three.createLattice(crystal.current!, data, {
            dark: root.dataset.theme === "dark",
            face: "#dbe4ea",
            page: getComputedStyle(root).getPropertyValue("--paper").trim(),
            mark: three.markPoints(MARK),
            markWidth: mark.current!.offsetWidth / stage.current!.clientWidth,
          });
          lattice.resize();
          lattice.render(0);
        } catch {
          // No WebGL: use the pre-rendered crystal instead.
          live = false;
          frames.load(range(set.film, total));
        }
        draw();
      };

      // A few frames spread over the whole film first, the rest once the visitor starts to scroll.
      const first = () => !gone && frames.load(range(0, live ? set.film : total).filter((n) => n % 12 === 0));
      if (document.readyState === "complete") first();
      else addEventListener("load", first, { once: true });
      const start = () => {
        started = true;
        frames.load(range(0, live ? set.film : total));
        if (live) build();
      };

      const select = gsap.utils.selector(track);
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              progress = self.progress;
              if (!started && progress > 0) start();
              draw();
            },
          },
        })
        // Only the buttons are switched off: the page keeps its main heading for screen readers.
        .to(select("[data-scene=open]"), { opacity: 0, y: -48, duration: 0.05 }, 0.09)
        .set(select("[data-scene=open] .btn"), { visibility: "hidden" }, 0.14)
        .fromTo(select("[data-scene=dish]"), { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.04 }, 0.18)
        .to(select("[data-scene=dish]"), { opacity: 0, y: -32, duration: 0.04 }, 0.35)
        .to(select(".scrim"), { opacity: 1, duration: 0.04 }, 0.42)
        .fromTo(select("[data-scene=crystals]"), { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.03 }, 0.44)
        .to(select("[data-scene=crystals]"), { opacity: 0, y: -32, duration: 0.03 }, 0.58)
        .fromTo(select("[data-scene=lattice]"), { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.04 }, 0.65)
        .to(select("[data-scene=lattice]"), { opacity: 0, y: -32, duration: 0.025 }, 0.765)
        .to([ruler.current, select(".scrim")], { opacity: 0, duration: 0.03 }, 0.785)
        .to(select("[data-film]"), { opacity: 0, duration: 0.06 }, 0.82)
        .fromTo(mark.current, { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.885)
        .to(crystal.current, { opacity: 0, duration: 0.02 }, 0.915)
        .fromTo(select("[data-scene=end]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.04 }, 0.91)
        .set({}, {}, 1);

      const resize = new ResizeObserver(() => {
        lattice?.resize();
        draw();
      });
      resize.observe(stage.current!);
      // The lattice bakes in the theme's colours, so a theme change rebuilds it.
      const theme = new MutationObserver(() => lattice && build());
      theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

      return () => {
        gone = true;
        removeEventListener("load", first);
        resize.disconnect();
        theme.disconnect();
        frames.dispose();
        lattice?.dispose();
      };
    },
    { dependencies: [shape], scope: track, revertOnUpdate: true },
  );

  return (
    <section ref={track} className="relative film:h-[350lvh] lg:film:h-[500lvh]">
      {/* The header stays see-through until this has scrolled by, just before the bright steel rim passes behind it. */}
      <Sky className="h-[calc(100svh-4rem)] film:h-[104lvh] lg:film:h-[158lvh]" />
      <div ref={stage} className="film:sticky film:top-0 film:h-lvh film:overflow-hidden">
        <div className="relative h-svh min-h-104 film:h-full film:min-h-0">
          <div data-film className="absolute inset-0 bg-[#0c2843]">
            <picture>
              <source media="(max-aspect-ratio: 1/1)" srcSet={tall.srcSet} sizes="100vw" />
              {/* eslint-disable-next-line jsx-a11y/alt-text -- the alt text is inside getImageProps */}
              <img {...wide} className="absolute inset-0 size-full object-cover" />
            </picture>
            <canvas
              ref={film}
              width={SETS[shape ?? "wide"].width}
              height={SETS[shape ?? "wide"].height}
              className="absolute inset-0 size-full object-cover"
              aria-hidden
            />
          </div>
          <canvas ref={crystal} className="invisible absolute inset-0 size-full" aria-hidden />
          <div className="scrim absolute inset-0 opacity-0" />

          <div data-scene="open" data-theme="dark" className="opening-veil on-dark wrap relative pt-(--hero-top) text-ink">
            <h1 className="opening">
              {hero.lines.map((line) => (
                <span key={line} className="line">
                  <span>{line} </span>
                </span>
              ))}
            </h1>
            <p className="lead mt-5 max-w-md md:mt-6">{hero.text}</p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <Link href="/contact" className="btn btn-primary max-sm:px-4">
                Request a quote
              </Link>
              <a href="#products" className="btn btn-line bg-deep max-sm:px-4">
                See what we make
              </a>
            </div>
          </div>

          <div ref={ruler} className="pointer-events-none absolute left-0 top-0 flex h-svh flex-col-reverse items-start pb-[calc(var(--bar)+env(safe-area-inset-bottom))] text-sm md:flex-row md:items-end">
            <div className="hidden h-12 items-center gap-3 bg-foot pl-(--gutter) pr-5 font-semibold tabular-nums text-white film:flex" aria-hidden>
              <span className="relative block h-3 w-36">
                <span className="absolute left-0 h-full w-0.5 bg-white" />
                <span data-part className="absolute left-0 top-[calc(50%-1px)] h-0.5 w-px origin-left bg-white" />
                <span data-part className="absolute left-0 h-full w-0.5 bg-white" />
              </span>
              <span data-part className="w-14" />
            </div>
          </div>
        </div>

        <div className="wrap section grid gap-x-8 gap-y-12 md:grid-cols-2 film:contents">
          {hero.scenes.map((scene, i) => (
            <div
              key={scene.still}
              data-scene={scene.still}
              className={`film:pointer-events-none film:absolute film:inset-x-0 film:top-0 film:opacity-0 ${i ? "film:text-[#0c2843]" : "md:col-span-2 film:text-white"}`}
            >
              <Image
                src={`/images/home/hero/${scene.still}.webp`}
                alt={scene.alt}
                width={1600}
                height={900}
                sizes={i ? "(min-width: 48rem) 50vw, 100vw" : "100vw"}
                className={`w-full object-cover film:hidden ${i ? "" : "md:aspect-21/9"}`}
              />
              <div className="film:mx-auto film:w-[min(100%-2*var(--gutter),90rem)] film:pt-(--hero-top)">
                <h2 className="title mt-5 max-w-[11ch] film:mt-0">{scene.title}</h2>
                {scene.text && <p className="lead mt-4 max-w-sm">{scene.text}</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="wrap flex flex-col items-center gap-8 pb-[clamp(4.5rem,10vw,10rem)] text-center film:contents [--mark:min(62vw,30rem,56svh)]">
          <div ref={mark} className="w-(--mark) film:absolute film:left-1/2 film:top-1/2 film:-translate-1/2 film:opacity-0">
            <Mark className="w-full" />
          </div>
          <div
            data-scene="end"
            className="flex flex-col items-center gap-7 film:invisible film:absolute film:inset-x-0 film:top-[calc(50%+var(--mark)*0.237+clamp(1.25rem,4svh,2.5rem))] film:px-(--gutter)"
          >
            <h2 className="title">{hero.end}</h2>
            <Link href="/contact" className="btn btn-primary">
              Request a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
