"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo } from "@/components/common/Logo";
import { Ring } from "@/components/plant/Station";
import { createScope, REST, type Scope } from "@/components/scope/engine";
import { opening } from "@/content/launch";
import { askClock, split } from "@/lib/countdown";
import styles from "./Opening.module.css";
import { createRibbon } from "./ribbon";
import { ring } from "./sound";

type Props = { at: number | null; date: string | null; ceremony: boolean; rehearsal: boolean };
type Stage = "count" | "held" | "ribbon" | "live";

/** The ribbon rolls out before it can be cut, and is cut by itself when nobody presses the button. */
const ROLLS = 2300;
const WAITS = 7500;
/** Crystals take this long to grow from one number into the next. */
const GROWS = 720;

const two = (value: number) => String(value).padStart(2, "0");
const ease = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;

/** The numbers and the bed of crystals, drawn by the site's own microscope. Null where WebGL is missing: then the page shows plain numbers. */
function growCrystals(canvas: HTMLCanvasElement, slide: HTMLElement, glass: HTMLElement) {
  const scene = canvas.parentElement!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let [before, now] = [[] as string[], [] as string[]];
  let [frame, changed, bed, last, tallest] = [0, 0, 0, 0, 100];
  let scope: Scope;

  const area = (element: Element) => {
    const [box, all] = [element.getBoundingClientRect(), scene.getBoundingClientRect()];
    return { x: box.left - all.left, y: box.top - all.top, width: box.width, height: box.height };
  };
  try {
    scope = createScope(canvas, {
      paint(sheet, width) {
        const scale = width / scene.clientWidth;
        const cells = [...slide.querySelectorAll("[data-cell]")].map(area);
        sheet.globalCompositeOperation = "lighter";
        sheet.textAlign = "center";
        sheet.textBaseline = "middle";
        for (const [colour, values] of [["#f00", now], ["#0f0", before]] as const)
          values.forEach((value, i) => {
            const { x, y, width: wide, height: high } = cells[i];
            tallest = Math.min(high * 1.12, (wide * 1.36) / value.length);
            const size = tallest * scale;
            sheet.font = `800 ${size}px ${getComputedStyle(canvas).fontFamily}`;
            sheet.fillStyle = colour;
            // Each figure keeps its own place, so a narrow 1 does not push its neighbour about.
            [...value].forEach((figure, n) => sheet.fillText(figure, (x + wide / 2) * scale + (n - (value.length - 1) / 2) * size * 0.61, (y + high / 2) * scale + size * 0.04));
          });
        sheet.globalCompositeOperation = "source-over";
      },
    });
  } catch {
    return null;
  }

  const draw = (time: number) => {
    const grown = still ? 1 : ease((time - changed) / GROWS);
    if (last) scope.pace(time - last);
    last = time;
    const tall = scene.clientHeight;
    if (!bed) {
      // Small numbers are made of small crystals, so they can be read as well as big ones.
      scope.render({ ...REST, height: (tall * 1300) / tallest, size: 0.58, dense: 0.95, habit: 3, filter: 0.5 + changed / 9000 + grown * 0.08, blend: grown }, area(slide));
      frame = grown < 1 ? requestAnimationFrame(draw) : 0;
      if (!frame) last = 0;
      return;
    }
    const age = (time - bed) / 1000;
    const { x, y, width } = area(glass);
    const spot = { left: (x + width / 2) / scene.clientWidth, top: (y + width / 2) / tall };
    scope.render({ ...REST, ...spot, height: tall * (3.1 - 1.3 * ease(age / 6)), dense: 0.7, habit: 3, grown: still ? 1 : ease(age / 3.4), filter: 0.4 + age * 0.13 }, area(glass));
    // The filters turn for a while and then rest, so an open page costs nothing.
    frame = !still && age < 40 ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const size = new ResizeObserver(() => {
    if (!bed) scope.rewrite();
    wake();
  });
  size.observe(scene);

  return {
    /** Grows new numbers. Crystals that belong to both the old and the new ones stay where they are. */
    write(values: string[]) {
      if (values.join() === now.join()) return;
      [before, now, changed] = [now, values, performance.now()];
      scope.rewrite();
      wake();
    },
    /** Fills the round glass with crystals. */
    fill() {
      bed = performance.now();
      scope.plain();
      wake();
    },
    stop() {
      size.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}

/**
 * A glass slide on which crystals grow into the time that is left. At zero the slide becomes the round window of a reactor, a ribbon
 * rolls out over it and is cut, and the glass fills with crystals. Only a visitor who is here at that moment sees it: afterwards the
 * same address answers with the website itself (proxy.ts).
 */
export function Opening({ at, date, ceremony, rehearsal }: Props) {
  const slide = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const scope = useRef<HTMLCanvasElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const ribbon = useRef<ReturnType<typeof createRibbon>>(null);
  const crystals = useRef<ReturnType<typeof growCrystals>>(null);
  const audio = useRef<AudioContext>(null);
  const [stage, setStage] = useState<Stage>("count");
  const [left, setLeft] = useState<number[]>();
  const [plain, setPlain] = useState(false);
  const [ready, setReady] = useState(false);
  const [loud, setLoud] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const cut = () => {
    setReady(false);
    ribbon.current?.cut(() => {
      crystals.current?.fill();
      setStage("live");
      if (audio.current) ring(audio.current);
    });
  };

  useEffect(() => {
    const seconds = rehearsal ? Number(new URLSearchParams(location.search).get("seconds")) : 0;
    const target = seconds > 0 ? Date.now() + seconds * 1000 : at;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (run: () => void, ms: number) => timers.add(setTimeout(run, ms));
    let [ahead, asked, gone, begun] = [0, 0, false, false];

    const begin = () => {
      begun = true;
      crystals.current?.write([]);
      if (!ceremony || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        crystals.current?.fill();
        return setStage("live");
      }
      setStage("ribbon");
      ribbon.current = createRibbon(air.current!, () => {
        const [box, all] = [glass.current!.getBoundingClientRect(), air.current!.getBoundingClientRect()];
        return { x: box.left - all.left + box.width / 2, y: box.top - all.top + box.height / 2, r: box.width / 2 };
      });
      later(() => ribbon.current?.start(), 900);
      later(() => setReady(true), 900 + ROLLS);
      later(cut, 900 + WAITS);
      later(() => setStage("live"), WAITS + 9000); // for a device too slow to draw the ceremony
    };
    const ask = async () => {
      if (seconds > 0) return true;
      try {
        const clock = await askClock();
        ahead = clock.ahead;
        return clock.open;
      } catch {
        return false; // No connection for a moment. The next tick asks again.
      }
    };
    const tick = async () => {
      timers.clear();
      const rest = target! - Date.now() - ahead;
      setLeft(split(rest));
      crystals.current?.write(split(rest).map(two));
      if (rest > 0) return later(tick, rest % 1000 || 1000);
      // Only the server decides that the doors are open.
      const open = await ask();
      if (gone || begun) return;
      if (open) return begin();
      if (++asked > 8) setStage("held");
      later(tick, asked > 8 ? 15000 : 1000);
    };
    const wake = () => {
      if (document.visibilityState === "visible" && !begun) ask();
    };
    const back = (event: PageTransitionEvent) => event.persisted && location.reload();
    // The numbers are cut out of the site's own typeface, so that has to be there first. So does the server's clock.
    Promise.all([document.fonts.ready, target !== null && ask()]).then(() => {
      if (gone) return;
      crystals.current = growCrystals(scope.current!, slide.current!, glass.current!);
      setPlain(!crystals.current);
      if (target === null) crystals.current?.write([...opening.soon]);
      else tick();
    });
    document.addEventListener("visibilitychange", wake);
    addEventListener("pageshow", back);
    return () => {
      gone = true;
      timers.forEach(clearTimeout);
      ribbon.current?.stop();
      crystals.current?.stop();
      document.removeEventListener("visibilitychange", wake);
      removeEventListener("pageshow", back);
    };
  }, [at, ceremony, rehearsal]);

  const toggle = () => {
    if (loud) audio.current?.close();
    audio.current = loud ? null : new AudioContext();
    setLoud(!loud);
  };
  // The page turns white while the website loads, unless it opens in another tab.
  const enter = (event: MouseEvent) => setLeaving(!(event.metaKey || event.ctrlKey || event.shiftKey));

  const counting = stage === "count" || stage === "held";
  /** Without a date there is nothing to count or to hear: the page says that the website is being upgraded, and how to reach us. */
  const timed = Boolean(date || left);
  const number = opening.phone.replaceAll(" ", "");
  return (
    <main className={styles.scene} data-stage={counting ? "count" : stage} data-undated={!timed || undefined} data-leaving={leaving || undefined}>
      <canvas ref={scope} className={`font-plate ${styles.scope}`} aria-hidden />
      <div ref={glass} className={styles.glass} data-still={plain || undefined} aria-hidden>
        <svg viewBox="-190 -190 380 380">
          <Ring />
        </svg>
      </div>

      <header className={`wrap ${styles.top}`}>
        <Logo className="h-12 w-auto md:h-14" />
        {timed && (
          <button type="button" onClick={toggle} aria-pressed={loud} className={styles.sound}>
            {loud ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
            {loud ? "Sound is on" : "Turn on sound"}
          </button>
        )}
      </header>

      {counting && (
        <div className={`wrap ${styles.words}`}>
          <h1 className="display max-w-[15ch]">{timed ? opening.title : opening.upgrade}</h1>
          {!timed && (
            <div>
              <p className="lead max-w-sm">{opening.contact}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`tel:${number}`} className="btn btn-primary">{`${opening.call} ${opening.phone}`}</a>
                <a
                  href={`https://wa.me/${number.slice(1)}?text=${encodeURIComponent(opening.greeting)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${opening.message} (opens in a new tab)`}
                  className="btn btn-line"
                >
                  {opening.message}
                </a>
              </div>
            </div>
          )}
        </div>
      )}
      <div ref={slide} className={styles.slide} aria-hidden={!counting}>
        <div className={styles.label}>
          {stage === "held" ? opening.held : date ? <><span className="small">{opening.label}</span> {date}</> : left ? opening.rehearsal : opening.undated}
        </div>
        <div role="timer" className={styles.cells} data-undated={!timed || undefined}>
          {opening.units.map((unit, i) => (
            <div key={unit} className={styles.cell}>
              <span data-cell className={plain ? `font-plate ${styles.plain}` : styles.figure}>
                {left ? two(left[i]) : date ? "" : opening.soon[i]}
              </span>
              {timed && <span>{unit}</span>}
            </div>
          ))}
        </div>
      </div>

      {stage === "ribbon" && <h1 className={`display ${styles.moment}`}>{opening.ceremony}</h1>}
      <canvas ref={air} className={`font-plate ${styles.air}`} aria-hidden />
      {ready && stage === "ribbon" && (
        <button type="button" autoFocus onClick={cut} className={`btn btn-primary ${styles.cut}`}>
          {opening.cut}
        </button>
      )}
      {stage === "live" && (
        <div className={`wrap ${styles.live}`}>
          <h1>{opening.live}</h1>
          <p className="lead mt-5 max-w-md">{opening.liveText}</p>
          {/* Not a Link: the address is the same, and only a new request reaches the website behind it. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" onClick={enter} className="btn btn-primary mt-8">
            {opening.enter}
          </a>
        </div>
      )}
      <p role="status" className="sr-only">
        {stage === "live" ? `${opening.live} ${opening.liveText}` : stage === "ribbon" ? opening.ceremony : ""}
      </p>
    </main>
  );
}
