"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { PITCH, Ring, Station } from "@/components/plant/Station";
import { steps } from "@/content/process";
import { statuses } from "@/content/quality";
import { glide } from "@/lib/scroll";
import { createScope, type Scope } from "./engine";
import { between, clamp, glassFor, heightAt, LANDED, LENGTH, measure, restAt, SEALED, STATIONS, stationAt, viewAt } from "./timeline";

/** What is said on the way down, and between which screens of scrolling. */
const captions = [
  { from: 0.75, to: 1.45, still: "powder", title: "To the eye, a white powder.", text: "This is how a raw material reaches the people who make medicines. It tells you almost nothing." },
  { from: 1.55, to: 2.2, still: "grains", title: "Closer, a crowd of crystals.", text: "Their size, shape and purity decide how the powder flows, mixes and dissolves." },
  { from: 2.35, to: 2.95, still: "crossed", title: "Cross two filters, and each one takes its own colour.", text: "Nothing here is dyed. The colour comes from how thick a crystal is and which way it lies." },
  { from: 3.05, to: LANDED + 0.45, still: "crystal", title: "One good crystal is chemistry.", text: "Flat faces, one even colour, sharp edges. It grew slowly and left its impurities behind." },
  { from: LANDED + 0.55, to: STATIONS - 0.3, still: "", title: "Every crystal the same is manufacturing.", text: "Follow one batch through the plant. The glass stays, the machines move past it." },
];

/**
 * The opening and the seven steps, drawn as one shot. Wide or narrow, the track is tall and its stage sticks, and scrolling moves the camera.
 * Without motion, with data saver or without WebGL (no `data-film` on <html>), the same content is a plain page with pictures.
 */
export function Story({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("film" in root.dataset)) return;
    const view = stage.current!;
    const find = <T extends Element>(name: string) => view.querySelector<T & HTMLElement>(`[data-part="${name}"]`)!;
    const [opening, readout, ring, label] = ["opening", "readout", "ring", "label"].map((name) => find(name));
    const timed = [...view.querySelectorAll<HTMLElement>("[data-from]")];
    const stops = [...view.querySelectorAll<HTMLElement>("[data-stop]")];
    const plain = () => void delete root.dataset.film;
    let scope: Scope;
    try {
      scope = createScope(canvas.current!);
    } catch {
      return plain();
    }
    canvas.current!.addEventListener("webglcontextlost", plain, { once: true });

    let [frame, last, shown, aim, aimed, turned, time] = [0, 0, -1, 0, 0, 0, 0];
    let near = false;
    const target = () => clamp((scrollY - track.current!.offsetTop) / innerHeight, 0, LENGTH - 1);

    const draw = (now: number) => {
      const dt = Math.min(now - last, 100);
      if (last && frame) scope.pace(now - last);
      last = now;
      const to = target();
      // The picture follows the scroll on a short leash, so one notch of a mouse wheel is a glide and not a jump.
      shown = shown < 0 || Math.abs(to - shown) > 3 ? to : shown + (to - shown) * (1 - Math.exp(-dt / 90));
      aim += (aimed - aim) * (1 - Math.exp(-dt / 180));
      const s = shown;
      const [width, height] = [view.clientWidth, view.clientHeight];
      const glass = glassFor(width, height);
      const { view: look, spin } = viewAt(s, width, height, aim);
      time += dt / 1000;
      turned += (spin * dt * Math.PI * 2) / 1000;

      const closing = between(s, LANDED + 0.4, STATIONS - 0.15);
      const wide = Math.hypot(width, height);
      const radius = wide + (glass.r - wide) * (1 - (1 - closing) ** 3);
      const [x, y] = [look.left * width, look.top * height];
      canvas.current!.style.clipPath = closing > 0 ? `circle(${radius}px at ${x}px ${y}px)` : "";
      scope.render({ ...look, turn: look.turn + turned, time }, closing === 1 ? { x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 } : undefined);

      // The headline lies on the bench under the slide, so it grows with everything else.
      const grown = heightAt(0) / heightAt(s);
      opening.style.transform = grown < 6 ? `scale(${grown})` : "";
      opening.style.transformOrigin = `${x}px ${y}px`;
      opening.style.opacity = String(1 - between(grown, 1.15, 2.6));
      opening.inert = grown > 1.7;

      const field = look.height * (closing ? 1 : width / height);
      readout.textContent = measure(field);
      readout.parentElement!.toggleAttribute("data-on", s > 0.55 && s < STATIONS - 0.3);
      // A sealed drum carries a label, not a window.
      ring.style.opacity = String(between(closing, 0.85, 1) - between(s, SEALED, SEALED + 0.12));
      view.style.setProperty("--t", stationAt(s).toFixed(4));
      view.style.setProperty("--in", between(s, STATIONS - 0.75, STATIONS - 0.05).toFixed(3));
      view.toggleAttribute("data-plant", s > STATIONS - 0.2);
      for (const item of timed) item.toggleAttribute("data-on", s >= Number(item.dataset.from) && s < Number(item.dataset.to));
      const at = Math.round(stationAt(s));
      stops.forEach((stop) => stop.toggleAttribute("data-on", s > STATIONS - 0.15 && Number(stop.dataset.stop) === at));
      stops.forEach((stop) => stop.matches("button") && stop.setAttribute("aria-current", String(Number(stop.dataset.stop) === at && s > STATIONS - 0.15)));
      label.toggleAttribute("data-on", s > SEALED);
      label.toggleAttribute("data-released", s > SEALED + 0.4);

      // Liquid and turning vessels move by themselves. Everything else rests as soon as the scroll does.
      const alive = look.liquid > 0.01 || spin > 0.001;
      const moving = Math.abs(to - shown) > 0.0005 || Math.abs(aimed - aim) > 0.002;
      frame = near && (alive || moving) ? requestAnimationFrame(draw) : 0;
      if (!frame) last = 0;
    };
    const wake = () => {
      if (!frame && near) frame = requestAnimationFrame(draw);
    };
    const point = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      aimed = (event.clientX / innerWidth) * 2 - 1;
      wake();
    };
    const seen = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      wake();
    });
    seen.observe(track.current!);
    const size = new ResizeObserver(wake);
    size.observe(view);
    addEventListener("scroll", wake, { passive: true });
    view.addEventListener("pointermove", point, { passive: true });
    root.dataset.scope = "";
    return () => {
      seen.disconnect();
      size.disconnect();
      removeEventListener("scroll", wake);
      view.removeEventListener("pointermove", point);
      cancelAnimationFrame(frame);
      delete root.dataset.scope;
    };
  }, []);

  const goTo = (station: number) => glide(track.current!.offsetTop + restAt(station) * innerHeight);

  return (
    <div ref={track} data-story className="relative bg-floor stage:h-(--track)" style={{ "--track": `${LENGTH * 100}svh` } as React.CSSProperties}>
      <div ref={stage} className="relative stage:sticky stage:top-0 stage:h-svh stage:overflow-hidden">
        <div data-part="opening" className="relative stage:absolute stage:inset-0 stage:z-1">
          {children}
        </div>

        {/* The line of machines slides past behind the glass. */}
        <div className="plant-line pointer-events-none absolute inset-0 hidden stage:block" aria-hidden>
          {steps.map(({ id }, i) => (
            <div key={id} data-stop={i} className="plant-stop" style={{ "--i": i, "--pitch": PITCH } as React.CSSProperties}>
              <Station id={id} linked className="size-full" />
            </div>
          ))}
        </div>

        <canvas ref={canvas} className="pointer-events-none absolute inset-0 hidden size-full stage:block" aria-hidden />

        <div className="glass pointer-events-none hidden stage:block" aria-hidden>
          <svg data-part="ring" viewBox="-184 -184 368 368" className="station absolute -inset-[11.333%] size-[122.667%] opacity-0">
            <Ring />
          </svg>
          <div data-part="label" className="drum-label">
            <span className="quarantine" style={{ background: statuses[0].colour }}>
              {statuses[0].name}
            </span>
            <span className="released">Approved</span>
            <span className="lines" />
          </div>
        </div>

        <div className="wrap stage:pointer-events-none stage:absolute stage:inset-0 stage:max-w-none stage:px-0">
          <ul className="grid gap-x-6 gap-y-12 pb-20 sm:grid-cols-2 stage:static stage:block stage:pb-0">
            {captions.map(({ title, text, still, ...time }) => (
              <li key={title} data-from={time.from} data-to={time.to} className={`caption ${still ? "" : "sm:col-span-2"}`}>
                {/* Shown only where the live picture is not. */}
                {still && <span className="still mb-5 block aspect-4/3 rounded-br-[2.75rem] bg-cover stage:hidden" style={{ "--still": `url(/images/scope/${still}.webp)` } as React.CSSProperties} aria-hidden />}
                <p className="statement">{title}</p>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <p className="field-of-view small hidden stage:block" aria-hidden>
            Field of view <span data-part="readout" className="ml-2 inline-block min-w-16 font-plate font-semibold tabular-nums text-ink" />
          </p>
        </div>

        <section id="seven-steps" aria-labelledby="seven-steps-title" className="wrap pb-24 stage:pointer-events-none stage:absolute stage:inset-0 stage:pb-0">
          <h2 id="seven-steps-title" className="plant-title title stage:text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] stage:leading-tight stage:tracking-normal">
            From raw material to sealed drum in seven steps
          </h2>
          <ol className="mt-12 grid gap-16 stage:mt-0 stage:block">
            {steps.map((step, i) => (
              <li key={step.id} data-stop={i} className="plant-text grid items-center gap-x-12 gap-y-6 lg:grid-cols-2 stage:block">
                <Station id={step.id} still={`/images/scope/step-${step.id}.webp`} className="w-full max-w-lg stage:hidden" />
                <div>
                  <h3 className="display stage:text-[clamp(1.75rem,1rem+3.4vw,4.75rem)]">
                    <span className="mr-[0.35em] text-pipe">{i + 1}</span>
                    {step.name}
                  </h3>
                  <p className="lead mt-4 max-w-md stage:max-lg:mt-2 stage:max-lg:text-[0.9375rem] stage:max-lg:leading-snug">{step.does}</p>
                  <dl className="mt-6 max-w-md stage:max-lg:hidden">
                    {[
                      ["Goes in", step.goesIn],
                      ["Comes out", step.comesOut],
                      ["We check", step.checked],
                    ].map(([name, value]) => (
                      <div key={name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-steel py-2.5">
                        <dt className="text-muted">{name}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/manufacturing" className="btn btn-line mt-14 stage:hidden">
            Each step in detail
          </Link>

          <nav aria-label="Seven steps" className="plant-nav hidden stage:block">
            <ol className="grid grid-cols-7">
              {steps.map(({ id, name }, i) => (
                <li key={id}>
                  <button type="button" data-stop={i} onClick={() => goTo(i)} aria-label={`Step ${i + 1}, ${name}`} className="group flex min-h-11 w-full flex-col items-start gap-2.5 text-left">
                    <span className="block h-1.5 w-full overflow-hidden bg-steel">
                      <span className="block h-full origin-left bg-pipe" style={{ scale: `clamp(0, var(--t) - ${i} + 1, 1) 1` }} />
                    </span>
                    <span className="small hidden font-medium text-muted transition-colors group-hover:text-ink group-data-on:text-ink lg:block">{name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </section>
      </div>
    </div>
  );
}
