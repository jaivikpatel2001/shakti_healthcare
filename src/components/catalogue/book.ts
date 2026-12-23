type Shape = { ratio: number; single: boolean };
type Options = Shape & { start: number; still: boolean; onChange: (page: number, turning: boolean) => void };

/** Makes a book out of the pages, inside `host`. `still` turns pages without movement, for visitors who asked for less of it. */
export async function openBook(host: HTMLElement, pages: HTMLElement[], { start, still, onChange, ...shape }: Options) {
  const { PageFlip } = await import("page-flip");
  const box = document.createElement("div");
  host.append(box);
  const flip = new PageFlip(box, { size: "stretch", width: 1000, height: 1000, minWidth: 1, maxWidth: 9000, minHeight: 1, maxHeight: 9000, autoSize: false, showCover: true, startPage: start, flippingTime: 900, maxShadowOpacity: 0.45 });

  // The library draws sixty times a second for ever, even after destroy(). Its loop is caught here before it starts,
  // and pages are drawn only while one is moving.
  const native = window.requestAnimationFrame;
  window.requestAnimationFrame = () => 0;
  try {
    flip.loadFromHTML(pages);
  } finally {
    window.requestAnimationFrame = native;
  }
  const render = flip.getRender();
  Object.defineProperty(render, "timer", { get: () => performance.now(), set: () => {} });
  let frame = 0;
  const draw = () => {
    render.render(performance.now());
    frame = flip.getState() === "read" && !render.animation ? 0 : requestAnimationFrame(draw);
  };
  const wake = () => (frame ||= requestAnimationFrame(draw));
  const tell = (turning: boolean) => {
    wake();
    onChange(flip.getCurrentPageIndex(), turning);
  };
  flip.on("changeState", ({ data }) => tell(data === "flipping"));
  flip.on("flip", () => tell(false));

  const next = () => {
    if (still) flip.turnToNextPage();
    else flip.flipNext();
    wake();
  };
  const back = () => {
    if (still) flip.turnToPrevPage();
    else flip.flipPrev();
    wake();
  };

  // The library judges a slow swipe by where the finger is, not by where it is going, and turns the wrong way.
  // So swipes are read here and kept from it. A tap still reaches it, as a click.
  let from: Touch | undefined;
  box.addEventListener("touchstart", (event) => {
    event.stopPropagation();
    from = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { capture: true, passive: true });
  box.addEventListener("touchend", ({ changedTouches: [to] }) => {
    if (!from) return;
    const [x, y] = [to.clientX - from.clientX, to.clientY - from.clientY];
    from = undefined;
    if (Math.abs(x) < 24 || Math.abs(x) < 1.5 * Math.abs(y)) return;
    if (x < 0) next();
    else back();
  });

  /** Call after `host` has changed its size. A phone gets one page at a time, and a taller one. */
  const fit = ({ ratio, single }: Shape) => {
    Object.assign(flip.getSettings(), { width: 1000 * ratio, minWidth: single ? 9000 : 1 });
    flip.update();
    wake();
  };
  fit(shape);
  flip.turnToPage(start); // It began with two pages side by side. A phone may want the second of them.

  return {
    fit,
    next,
    back,
    goTo: (page: number) => {
      if (still) flip.turnToPage(page);
      else flip.flip(page);
      wake();
    },
    close: () => {
      cancelAnimationFrame(frame);
      flip.destroy();
    },
  };
}
export type Book = Awaited<ReturnType<typeof openBook>>;
