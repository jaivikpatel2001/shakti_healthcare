import Image from "next/image";
import { site } from "@/config/site";
import type { Photo as PhotoData } from "@/content/photo";

type Props = { photo: PhotoData; sizes: string; className?: string; preload?: boolean };

/** Fills its box, so the caller sets the size or aspect ratio. In a draft, Unsplash photos are tagged as stand-ins. */
export function Photo({ photo, sizes, className = "", preload = false }: Props) {
  const standIn = photo.src.startsWith("https://images.unsplash.com");
  return (
    <figure className={`relative overflow-hidden bg-land ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        // The site's resizer gives up on a slow remote photo after 7 seconds and leaves a blank.
        unoptimized={standIn}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${preload ? "" : "settle"}`}
      />
      {site.draft && standIn && (
        <figcaption className="absolute bottom-0 left-0 bg-paper px-2.5 py-1 text-xs text-muted in-[.vessel]:bottom-auto in-[.vessel]:top-0 in-[.lens]:bottom-[12%] in-[.lens]:left-1/2 in-[.lens]:-translate-x-1/2">Stand-in photo</figcaption>
      )}
    </figure>
  );
}
