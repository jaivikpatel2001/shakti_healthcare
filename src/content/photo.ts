export type Photo = { src: string; alt: string };

/** Unsplash stand-ins (free licence). Replace `src` with "/images/..." once the company supplies photos. */
export const standIn = (id: string, alt: string, width = 1600): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?w=${width}&q=75&fm=jpg&fit=max`,
  alt,
});

/** Pictures made with an image tool, in public/images/home. They illustrate a material, not this company. */
export const made = (file: string, alt: string): Photo => ({ src: `/images/home/${file}.webp`, alt });

/** The same, but it shows a plant or a site, so a photo of the real one must replace it before launch. */
export const draftOnly = made;
