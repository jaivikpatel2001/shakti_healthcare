import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { walk } from "@/content/plant";

/**
 * A walk through the plant. A picture grows until its room fills the screen, and the next room opens inside it.
 * Only CSS: the scroll position drives it where the browser can. Elsewhere, and without motion, the rooms are a plain set of pictures.
 */
export const Walk = ({ children }: { children: ReactNode }) => (
  <section className="walk">
    <div className="walk-stage">
      <div className="walk-title wrap">{children}</div>
      <ol className="walk-rooms wrap">
        {walk.map(({ photo, name, text, fact }, i) => (
          <li key={name} className="walk-room" style={{ "--i": i } as React.CSSProperties}>
            <div className="walk-view">
              <Photo photo={photos[photo]} sizes="100vw" className="walk-photo" />
            </div>
            <div className="walk-text">
              <h3 className="statement">{name}</h3>
              <p className="mt-3 text-muted">{text}</p>
              <p className="mt-3 font-plate text-lg font-semibold">{fact}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
