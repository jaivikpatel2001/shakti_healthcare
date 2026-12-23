"use client";

import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Download, LayoutGrid, Maximize, Minimize, X, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/common/Logo";
import { catalogue, pages } from "@/content/catalogue";
import { openBook, type Book } from "./book";
import css from "./Reader.module.css";

const ZOOMS = [1, 1.5, 2, 2.75];
const LAST = pages.length - 1;
/** Width by height. The phone page must stay under 0.68, where Sheets.module.css changes over. */
const [A4, PHONE] = [210 / 297, 0.65];

const Tool = ({ icon: Icon, label, ...rest }: { icon: LucideIcon; label: string } & React.ComponentProps<"button">) => (
  <button type="button" aria-label={label} title={label} className={css.tool} {...rest}>
    <Icon aria-hidden />
  </button>
);

/**
 * The catalogue as a book. `children` are the finished pages: they are what search engines, printers and browsers without JavaScript
 * get. The book is made from copies of them, so the library can move those about while React keeps the originals.
 */
export function Reader({ back, children }: { back: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLDialogElement>(null);
  const book = useRef<Book>(undefined);
  const zoomed = useRef(0);
  const [{ page, turning, single }, setView] = useState({ page: 0, turning: false, single: false });
  const [zoom, setZoom] = useState(0);
  const [full, setFull] = useState<boolean>();

  /** The size of the book follows the free space, and the zoom multiplies it. */
  const measure = useCallback(() => {
    const { clientWidth: wide, clientHeight: high } = stage.current!;
    const phone = innerWidth < 640;
    const ratio = phone ? PHONE : A4;
    const single = wide < high * ratio * 1.6;
    const across = ratio * (single ? 1 : 2);
    const [free, room] = [wide - (phone ? 24 : single ? 48 : 144), high - (phone ? 20 : 40)];
    // On a very low window, such as a phone on its side, the book fills the width and the page scrolls.
    const height = (high < 420 ? free / across : Math.min(room, free / across)) * ZOOMS[zoomed.current];
    Object.assign(host.current!.style, { width: `${Math.floor(height * across)}px`, height: `${Math.floor(height)}px` });
    setView((view) => (view.single === single ? view : { ...view, single }));
    return { ratio, single };
  }, []);

  useEffect(() => {
    let gone = false;
    const [box, view] = [host.current!, stage.current!];
    const copies = [...stack.current!.children].map((sheet) => sheet.cloneNode(true) as HTMLElement);
    const start = Math.min(LAST, Math.max(0, Number(location.hash.match(/^#page-(\d+)$/)?.[1] ?? 1) - 1));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Next hides a page before it cleans up, which counts as a change of size.
    const size = new ResizeObserver(() => stage.current && book.current?.fit(measure()));
    openBook(box, copies, { ...measure(), start, still, onChange: (page, turning) => setView((view) => ({ ...view, page, turning })) }).then(
      (opened) => {
        if (gone) return opened.close();
        book.current = opened;
        view.dataset.ready = "";
        size.observe(view);
        // Pictures further on are fetched now, so no page turns up blank.
        for (const picture of box.querySelectorAll("img")) picture.loading = "eager";
      },
      () => delete view.dataset.book, // Without the library the pages stay as they are, one under the other.
    );

    const keys = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || index.current!.open) return;
      const act = {
        ArrowRight: () => book.current?.next(),
        PageDown: () => book.current?.next(),
        ArrowLeft: () => book.current?.back(),
        PageUp: () => book.current?.back(),
        Home: () => book.current?.goTo(0),
        End: () => book.current?.goTo(LAST),
      }[event.key];
      if (!act) return;
      event.preventDefault();
      act();
    };
    const screen = () => setFull(document.fullscreenEnabled ? !!document.fullscreenElement : undefined);
    screen();
    addEventListener("keydown", keys);
    document.addEventListener("fullscreenchange", screen);
    return () => {
      gone = true;
      size.disconnect();
      removeEventListener("keydown", keys);
      document.removeEventListener("fullscreenchange", screen);
      book.current?.close();
      book.current = undefined;
      delete view.dataset.ready;
    };
  }, [measure]);

  /** Keeps the point in the middle of the screen where it is. */
  const magnify = (level: number) => {
    const view = stage.current!;
    const middle = [(view.scrollLeft + view.clientWidth / 2) / view.scrollWidth, (view.scrollTop + view.clientHeight / 2) / view.scrollHeight];
    zoomed.current = level;
    setZoom(level);
    view.toggleAttribute("data-zoomed", level > 0);
    book.current?.fit(measure());
    view.scrollTo(middle[0] * view.scrollWidth - view.clientWidth / 2, middle[1] * view.scrollHeight - view.clientHeight / 2);
  };

  /** Small copies of the pages, made the first time the overview opens. */
  const overview = () => {
    index.current!.showModal();
    index.current!.querySelectorAll<HTMLElement>("[data-thumb]").forEach((slot, i) => {
      if (slot.firstChild) return;
      slot.append(stack.current!.children[i].cloneNode(true));
      for (const picture of slot.querySelectorAll("img")) [picture.sizes, picture.loading] = ["160px", "eager"];
    });
  };

  const spread = !single && page > 0 && page < LAST;
  const words = spread ? `Pages ${page + 1} and ${page + 2} of ${pages.length}` : `Page ${page + 1} of ${pages.length}`;
  const end = page + (spread ? 1 : 0) >= LAST;
  // A closed book stands in the middle. It moves over as it opens, to make room for the second page.
  const closed = single || turning ? undefined : page === 0 ? "front" : page === LAST ? "behind" : undefined;

  return (
    <div data-reader className={css.reader} data-lenis-prevent>
      <div className={css.bar}>
        <Link href="/" className={css.home}>
          <Logo />
        </Link>
        <div className={css.turn} role="group" aria-label="Pages">
          <Tool icon={ChevronFirst} label="First page" disabled={page === 0} onClick={() => book.current?.goTo(0)} />
          <Tool icon={ChevronLeft} label="Previous page" disabled={page === 0} onClick={() => book.current?.back()} />
          <p role="status">
            <span className="sr-only">{words}</span>
            <span aria-hidden>{`${page + 1}${spread ? `\u2013${page + 2}` : ""} of ${pages.length}`}</span>
          </p>
          <Tool icon={ChevronRight} label="Next page" disabled={end} onClick={() => book.current?.next()} />
          <Tool icon={ChevronLast} label="Last page" disabled={end} onClick={() => book.current?.goTo(LAST)} />
        </div>
        <div className={css.look} role="group" aria-label="Size">
          <Tool icon={ZoomOut} label="Zoom out" disabled={zoom === 0} onClick={() => magnify(zoom - 1)} />
          <Tool icon={ZoomIn} label="Zoom in" disabled={zoom === ZOOMS.length - 1} onClick={() => magnify(zoom + 1)} />
          {full !== undefined && <Tool icon={full ? Minimize : Maximize} label={full ? "Leave full screen" : "Full screen"} onClick={() => (full ? document.exitFullscreen() : document.documentElement.requestFullscreen())} />}
        </div>
        <div className={css.ways}>
          <Tool icon={LayoutGrid} label="All pages" aria-haspopup="dialog" onClick={overview} />
          <a href={catalogue.file} download aria-label="Download PDF" title="Download PDF" className={css.tool}>
            <Download aria-hidden />
          </a>
          <Link href={back} aria-label="Close the catalogue" title="Close the catalogue" className={css.tool}>
            <X aria-hidden />
          </Link>
        </div>
      </div>

      <div
        ref={stage}
        className={css.stage}
        data-book=""
        role="group"
        aria-label={catalogue.title}
        tabIndex={zoom ? 0 : undefined}
        onPointerMove={(event) => {
          if (zoom && event.pointerType === "mouse" && event.buttons === 1) stage.current!.scrollBy(-event.movementX, -event.movementY);
        }}
      >
        <div ref={host} className={css.book} data-closed={closed} data-single={single ? "" : undefined} style={{ "--read": page / LAST } as React.CSSProperties} />
        <div ref={stack} className={css.stack}>
          {children}
        </div>
      </div>

      <dialog ref={index} aria-label="All pages" className={`menu ${css.index}`} onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}>
        <div>
          <div className={css.head}>
            <h2 className="subhead">All pages</h2>
            <Tool icon={X} label="Close the overview" onClick={() => index.current!.close()} />
          </div>
          <ol>
            {pages.map((name, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-current={page === i || (spread && page + 1 === i) ? "page" : undefined}
                  onClick={() => {
                    index.current!.close();
                    book.current?.goTo(i);
                  }}
                >
                  <span data-thumb="" inert className={css.thumb} />
                  <span>
                    {i + 1}
                    {name && ` ${name}`}
                    {!name && <span className="sr-only"> {pages.slice(0, i).findLast(Boolean)}, continued</span>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </div>
  );
}
