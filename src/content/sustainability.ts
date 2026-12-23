import { draftOnly, standIn } from "./photo";

export const sustainability = {
  title: "Use less to make the same.",
  lead: "Making chemicals takes water, heat and solvent. The work is to need less of each, and to clean what we do use.",
  image: draftOnly("sustainability/home-sustainability-water", "Rings spreading from a drop on a still pool of water"),
};

export const water = {
  title: "Water and waste",
  text: "Process water is treated on site before it leaves. Solid waste is sorted by hazard and goes to licensed handlers.",
  sample: true,
  image: standIn("1705708551607-6d22d7993e77", "Two round water treatment tanks seen from above"),
};

export const solvent = {
  title: "One solvent, many batches",
  steps: [
    { name: "Collect", text: "Used solvent is kept separate, one type to a tank." },
    { name: "Distil", text: "Heating turns it to vapour and leaves the impurities behind." },
    { name: "Test", text: "It has to meet the same limits as new solvent." },
    { name: "Reuse", text: "It goes back to the process it came from." },
  ],
  sample: true,
};

export const workingWell = [
  { name: "Energy", text: "Heat from one process step warms the next. Lagging, steam traps and motors are checked on a schedule.", sample: true },
  { name: "Safety", text: "Every task that uses hazardous material starts with a written risk assessment.", sample: true },
];

/** CSR. The projects are samples: replace them with real ones, or delete those the company does not run. */
export const community = {
  title: "Our work in the community",
  text: "Corporate social responsibility (CSR) starts with the people who live beside our sites.",
  topics: [
    { name: "Skills", text: "Apprenticeships in production, laboratory work and maintenance." },
    { name: "Health", text: "Free health check-ups in nearby villages, twice a year." },
    { name: "Schooling", text: "Laboratory equipment for local schools, and visits to see it used at work." },
    { name: "Conduct", text: "One code of conduct for employees, contractors and suppliers." },
  ],
  sample: true,
  note: "[CSR policy, committee, projects and yearly spend to confirm]",
};

export const measures = {
  title: "What we should be measured on",
  text: "Each figure is per tonne of product, so growth cannot hide waste.",
  items: ["Water used", "Energy used", "Solvent recovered", "Waste sent to landfill"],
  note: "[Baseline year and yearly figures to confirm]",
};
