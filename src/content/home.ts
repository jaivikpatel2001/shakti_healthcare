/**
 * Homepage copy and images. Products come from catalogue.ts and articles from insights.ts.
 *
 * The same rules hold for every file in this folder:
 * `sample: true` marks realistic stand-in facts. The page labels them "Sample data" while the site is a draft.
 * Text in [square brackets] is waiting on the company and is never filled with a sample: certificates, approvals,
 * inspections. `npm run check:content` lists both and fails until none are left.
 * Everything else describes what a thing is, not what this company has achieved.
 */

import { draftOnly, made } from "./photo";

export const hero = {
  lines: ["Medicine begins", "with its materials."],
  text: "Active ingredients, excipients, intermediates and solvents for the companies that make medicines.",
  opening: "White powder shaped like a snowy mountain range against a navy background",
  scenes: [
    { title: "These are not mountains.", still: "dish", alt: "The same powder seen from further back: a small heap in a steel dish" },
    { title: "Every grain is a crystal.", still: "crystals", alt: "The powder up close: a mass of small, sharp-edged white crystals" },
    {
      title: "Purity is order.",
      text: "As a crystal grows, matching molecules lock into place and most impurities are left behind.",
      still: "lattice",
      alt: "Paracetamol molecules packed in the repeating zigzag of their crystal",
    },
  ],
  end: "Made from the molecule up.",
};

export const introduction = {
  title: "We make the ingredients behind the medicine.",
  body: "Our customers need the same material, batch after batch, with the paperwork to prove it. That is the whole of our work.",
  sample: true,
  image: made("introduction/home-introduction-material", "Gloved hand levelling white powder in a steel tray with a straight edge"),
};

/** Paracetamol, drawn from its published crystal structure. Shown as an example of an active ingredient. */
export const molecule = {
  title: "Twenty atoms, one medicine.",
  text: "This is paracetamol. Pick a part of the molecule to see what it does.",
  alt: "Ball-and-stick model of a paracetamol molecule: a ring of six carbon atoms with a hydroxyl group at one end and an amide group at the other",
  parts: [
    { id: "ring", name: "Ring", text: "Six carbon atoms in a flat ring. It keeps the molecule rigid." },
    { id: "hydroxyl", name: "Hydroxyl group", text: "One oxygen and one hydrogen. It bonds to the next molecule in the crystal." },
    { id: "amide", name: "Amide group", text: "Nitrogen, carbon, oxygen and hydrogen. It holds the other end of that bond." },
  ],
  source: "Drawn from published crystal data: Crystallography Open Database, entry 2007205. Shown as an example of an active ingredient.",
} as const;

export const manufacturing = {
  title: "From raw material to release",
  note: "[Equipment, capacity and process details to confirm]",
  steps: [
    {
      name: "Raw material",
      text: "Incoming materials are identified, sampled and held until they are approved for use.",
      image: draftOnly("manufacturing/home-manufacturing-raw-material", "Open drum of white powder in front of a row of closed drums"),
    },
    {
      name: "Processing",
      text: "Reaction, separation, drying and sizing, with the critical steps monitored and recorded.",
      image: draftOnly("manufacturing/home-manufacturing-processing", "Stainless steel reactor with a round sight glass, seen from below"),
    },
    {
      name: "Testing",
      text: "Samples from the batch are tested against its specification.",
      image: made("manufacturing/home-manufacturing-testing", "Gloved hand placing a glass vial in a round sample tray"),
    },
    {
      name: "Release",
      text: "The batch record is reviewed, and only then is the batch packed and dispatched.",
      image: draftOnly("manufacturing/home-manufacturing-release", "Row of closed white drums beside an open loading door"),
    },
  ],
};

/** Behind the figures: day in the light theme, night in the dark one. */
export const site = {
  day: draftOnly("glance/home-facility-day", "Long white factory building with a taller navy block, in morning light"),
  night: draftOnly("glance/home-facility-night", "The same factory building at night with its windows lit"),
};

/** Replace each value with a verified number, then delete its `sample` flag. */
export const figures: { label: string; value: number; sample?: boolean }[] = [
  { label: "Years in business", value: 18, sample: true },
  { label: "Manufacturing sites", value: 2, sample: true },
  { label: "Product categories", value: 5 },
  { label: "Markets supplied", value: 24, sample: true },
  { label: "Tonnes made each year", value: 1200, sample: true },
];

export const quality = {
  title: "A clean result has one peak.",
  text: "In a chromatography test, each substance in a sample shows up as its own peak. A pure sample shows one.",
  chart: "Illustrative chromatogram: a flat line, one tall narrow peak, then a flat line again",
  topics: [
    { name: "Quality assurance", text: "The system around the work: procedures, training, change control, deviations and audits." },
    { name: "Quality control", text: "The checks on the work: sampling and testing of incoming materials, in-process samples and finished batches." },
    { name: "Testing", text: "Identity, assay, impurities, moisture, particle size and residual solvents, as each specification requires." },
    { name: "Documentation and traceability", text: "A record that links a finished batch back to its materials, equipment and people." },
    { name: "Regulatory standards", text: "[Certificates, licences and inspection history to confirm]" },
  ],
  documents: [
    { name: "Certificate of analysis", text: "Test results for one batch" },
    { name: "Specification", text: "The limits a batch is tested against" },
    { name: "Safety data sheet", text: "Hazards, handling, storage and transport" },
    { name: "Method of analysis", text: "How each test is carried out" },
    { name: "Stability data", text: "Evidence behind the retest date or shelf life" },
    { name: "Regulatory filing status", text: "Drug master file or CEP, where one exists" },
  ],
  documentsNote: "Documents vary by product. [Available documents to confirm]",
};

export const research = {
  title: "From bench to batch",
  text: "A process that works in a flask still has to work in a vessel. Research and development is how it gets there.",
  topics: [
    { name: "Process development", text: "Finding a route that is safe, repeatable and economical at scale." },
    { name: "Analytical development", text: "Building the methods that prove identity, purity and strength." },
    { name: "Technology transfer", text: "Moving a process from laboratory to plant without changing the result." },
  ],
  note: "[R&D team, equipment and projects to confirm]",
  crystals: {
    open: made("innovation/home-innovation-crystals-open", "Fans of fine crystals, bright blue and white"),
    crossed: made("innovation/home-innovation-crystals-crossed", "The same crystals with most of the fans turned dark"),
    label: "Turn the filter",
    note: "Illustration of crystals under a polarised light microscope. Each fan goes bright or dark as the filter turns, which shows how its crystals are lined up.",
  },
  image: made("innovation/home-innovation-bench", "Small glass reactor on a laboratory bench with crystals swirling in clear liquid"),
};

export const sustainability = {
  title: "How we make it matters as much as what we make.",
  topics: [
    { name: "Water and waste", text: "Spent solvent is recovered and distilled for reuse.", sample: true },
    { name: "Energy", text: "Heat from one process step warms the next.", sample: true },
    { name: "Community", text: "Skills, health and schooling for the people who live near our sites.", sample: true },
  ],
};

/** x and y are the region's centre on public/images/world.svg, in percent. */
export const global = {
  title: "Where we supply",
  text: "Choose a region to see the countries we supply.",
  regions: [
    { name: "South Asia", countries: "India, Nepal, Sri Lanka, Bangladesh", sample: true, x: 69.6, y: 42.1 },
    { name: "South-East Asia", countries: "Vietnam, Thailand, Indonesia, Philippines", sample: true, x: 79.4, y: 49.6 },
    { name: "Middle East", countries: "United Arab Emirates, Saudi Arabia, Jordan, Oman", sample: true, x: 60.4, y: 39.1 },
    { name: "Africa", countries: "Kenya, Nigeria, Egypt, Ghana", sample: true, x: 52.7, y: 56.4 },
    { name: "Europe", countries: "Germany, Spain, Italy, Poland", sample: true, x: 50.7, y: 21.2 },
    { name: "Americas", countries: "Brazil, Mexico, Colombia, Peru", sample: true, x: 21.4, y: 49.6 },
  ],
};

export const finalCta = {
  title: "Tell us what you are making.",
  routes: [
    { name: "Request a quote", text: "Send a product, grade, quantity and destination.", href: "/contact" },
    { name: "Request documents", text: "Ask for the papers your approval process needs.", href: "/quality#documents" },
    { name: "Discuss a partnership", text: "Talk about supply agreements or custom work.", href: "/contact?about=partnership" },
  ],
};
