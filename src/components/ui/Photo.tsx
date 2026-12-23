import Image from "next/image";
import { site } from "@/config/site";
import type { Photo as PhotoData } from "@/content/photos";

type Props = { photo: PhotoData; sizes: string; className?: string; caption?: string; preload?: boolean };

/** `className` sizes the picture itself and gives it its bend. A caption sits under it, never on it. */
export function Photo({ photo, sizes, className = "", caption, preload = false }: Props) {
  const standIn = photo.src.startsWith("https://images.unsplash.com");
  return (
    <figure className={caption ? "" : "contents"}>
      <div className={`photo relative overflow-hidden bg-steel ${className}`}>
        {/* The site's resizer gives up on a slow remote photo after 7 seconds and leaves a blank, so stand-ins skip it. */}
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} unoptimized={standIn} preload={preload} fetchPriority={preload ? "high" : undefined} className="object-cover" />
        {site.draft && standIn && <span className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/40 px-2 text-[0.6875rem] leading-5 text-white">Stand-in {photo.id}</span>}
      </div>
      {caption && <figcaption className="small mt-3 text-muted">{caption}</figcaption>}
    </figure>
  );
}
