export type Photo = { id: string; src: string; alt: string };

/**
 * Every photograph on the site: its number in docs/image-prompts.md, a stand-in from Unsplash (free licence), and what it shows.
 * To replace one, save the picture as public/images/photos/<name>.jpg (or .webp, .png, .avif) and restart. Nothing here has to change.
 * A picture made with an image tool that shows a plant, a room or people is saved as <name>.draft.jpg: it is shown, but still counts as open.
 */
const list = {
  tanks: ["HC-01", "1614111218953-d5c60f62e3af", "Row of polished steel reactors in a white production hall"],
  valves: ["HC-02", "1532634786-c8f8c46a0062", "Steel valves with white handwheels and drops of condensation"],
  manway: ["HC-03", "1790535002115-5c68efe11dfe", "Closed round manway of a steel reactor, held by eight clamps"],
  hall: ["HC-04", "1748002388689-c62b45d5c28b", "White cleanroom corridor leading to green double doors"],
  floor: ["HC-05", "1748000970909-845f4aa144d2", "Two people in cleanroom suits push a steel container across a wide production hall"],
  gowned: ["HC-06", "1669101283561-642d16d924ba", "Two people in cleanroom suits check a clipboard beside a machine"],
  window: ["HC-07", "1669101283516-e608dcf142df", "Cleanroom seen through a round steel window"],
  hygiene: ["HC-08", "1669101283107-b32aab60587a", "Person in a cleanroom suit wiping down a wall"],
  analyst: ["HC-09", "1745420052756-1b1c294a6420", "Gloved hands tip white powder from a spatula into a flask"],
  bench: ["HC-10", "1669344319217-19810a5e3d3b", "Laboratory bench with a glass reactor and a balance"],
  autosampler: ["HC-11", "1614934273187-c83f8780fad9", "Needle dipping into a sample vial on a round tray"],
  utilities: ["HC-12", "1786294112341-b86211513b92", "White insulated pipes with three blue handwheels"],
  pipes: ["HC-13", "1622534376374-fe4480328daa?sat=-75", "Four white pipes bending downwards against a pale sky"],
  building: ["HC-14", "1790309496664-ffa0a03f42f3", "White plant building at sunrise after rain"],
  team: ["HC-15", "1613620838744-a0fbfb76bae3", "Workers in blue uniforms at a machine"],
  powder: ["HC-16", "1593095948071-474c5cc2989d", "Steel scoop in fine white powder"],
  solution: ["HC-17", "1643625818238-2169a1a029dd", "Gloved hand pouring a clear liquid into a beaker"],
  salt: ["HC-18", "1763974463967-647601c65961", "White powder and clear crystals on two steel scoops"],
  crystals: ["HC-19", "1634445255355-c2e3cdb11986", "Mass of clear crystals, close up"],
  // These four came with the product catalogue. Until each one is there, the photograph named in the middle stands in.
  steroids: ["HC-20", "crystals", "Mass of clear crystals, close up"],
  cobalamin: ["HC-21", "salt", "Dark red crystals, close up"],
  research: ["HC-22", "bench", "Laboratory bench with a glass reactor and a balance"],
  drums: ["HC-23", "gowned", "Two people in cleanroom suits check a clipboard beside a machine"],
} as const;
type Name = keyof typeof list;

/** Pictures found in public/images/photos when the site was built, see next.config.ts. */
const own: Record<string, string> = JSON.parse(process.env.OWN_PHOTOS || "{}");

const source = (name: string): string => {
  const [, standIn] = list[name as Name];
  if (own[name]) return own[name];
  if (standIn in list) return source(standIn);
  return `https://images.unsplash.com/photo-${standIn}${standIn.includes("?") ? "&" : "?"}w=2000&q=75&fm=jpg&fit=max`;
};

export const photos = Object.fromEntries(Object.entries(list).map(([name, [id, , alt]]) => [name, { id, alt, src: source(name) }])) as Record<Name, Photo>;

/** One picture for each product family, at the top of its page. */
export const covers = { steroids: photos.powder, hormones: photos.salt, vitamins: photos.cobalamin, "other-active-ingredients": photos.solution, "steroids-under-development": photos.research };
