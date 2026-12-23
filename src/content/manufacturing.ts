import { standIn } from "./photo";

export const manufacturing = {
  title: "How a batch is made.",
  lead: "Five stages turn raw materials into a finished powder. Each one is measured before the next begins.",
  image: standIn("1513828418004-7aa1c7e5c824", "Rows of tall stainless steel vessels on either side of a plant room"),
};

export const process = {
  title: "The five stages",
  steps: [
    {
      name: "Reaction",
      text: "Raw materials go into a vessel and react under controlled temperature, pressure and stirring.",
      record: ["Temperature", "Pressure", "Order and rate of addition", "End of reaction"],
      image: standIn("1513828742140-ccaa28f3eda0", "Steel vessels, pipework and hoses in a process plant"),
    },
    {
      name: "Separation",
      text: "The product crystallises out of solution. It is filtered or spun from the liquid, then washed.",
      record: ["Cooling rate", "Wash volume", "Crystal form"],
      image: standIn("1706901358714-e907aa9b8ac7", "Curved steel rim of a round vessel in low light"),
    },
    {
      name: "Drying",
      text: "Gentle heat or vacuum takes away the last of the solvent and water without harming the crystals.",
      record: ["Temperature", "Vacuum", "Loss on drying"],
      image: standIn("1586528243244-b59acfb12d80", "Operator beside processing equipment in a clean production room"),
    },
    {
      name: "Milling and sizing",
      text: "Dry powder is milled and sieved to the particle size the customer's own process needs.",
      record: ["Screen size", "Particle size", "Metal check"],
      image: standIn("1711610378106-e06a37bac30c", "Round steel sieve with a fine mesh, seen from above"),
    },
    {
      name: "Packing",
      text: "Powder goes into lined drums. Each drum is weighed, labelled, sealed and added to the batch record.",
      record: ["Net weight", "Label check", "Seal number"],
      image: standIn("1587293852726-70cdb56c2866", "Palletised goods stacked on tall warehouse racking"),
    },
  ],
};

export const changeover = {
  title: "Before a line changes product",
  text: "The last product must be gone before the next one arrives.",
  steps: [
    "The equipment is cleaned to a written procedure.",
    "A rinse or swab sample is tested for what was there before.",
    "Old labels, papers and materials leave the room.",
    "A second person checks the line and signs.",
  ],
  note: "[Cleaning and changeover practice to confirm]",
};

export const equipment = {
  title: "Equipment and capacity",
  text: "Reactors, centrifuges, dryers, mills, sieves and packing lines. Ask for the current list with sizes and materials of construction.",
  note: "[Equipment list and annual capacity to confirm]",
};

export const facilities = {
  title: "Where the work happens.",
  lead: "Production, laboratories, utilities and storage, arranged so that a batch only moves forward.",
  image: standIn("1766866763822-985dbc6f3405", "Corner of a white ribbed industrial building against a deep blue sky"),
};

export const flow = {
  title: "One way through the building",
  text: "Materials that have not been approved never share a space with those that have.",
  areas: [
    { name: "Receiving", text: "Deliveries are checked against the order and sampled." },
    { name: "Quarantine", text: "Nothing leaves until the laboratory approves it." },
    { name: "Production", text: "Reaction, separation and drying." },
    { name: "Clean area", text: "Milling, sizing and packing, where the powder is exposed." },
    { name: "Dispatch", text: "Released batches only." },
  ],
  note: "[Site names, addresses, floor areas and room classes to confirm]",
};

export const spaces = [
  {
    name: "Clean areas",
    text: "Filtered air, smooth surfaces and protective clothing keep the product and the people apart.",
    image: standIn("1669101283142-a61e26f8c352", "Operator in dark protective clothing in a white room with a blue door"),
  },
  {
    name: "Utilities",
    text: "Purified water, steam, chilled water and clean air. A plant is only as steady as these.",
    image: standIn("1513828583688-c52646db42da", "Blue motor among steel pipework"),
  },
  {
    name: "Storage",
    text: "Separate areas for quarantined, approved and rejected material, with temperature recorded.",
    image: standIn("1644079446600-219068676743", "Long warehouse aisle between tall racks"),
  },
];

export const visit = {
  title: "Come and see it",
  text: "Customers audit their suppliers, and we would rather you did it in person. To plan a visit, tell us:",
  points: ["The products you are assessing", "The standard you audit against", "How many people are coming", "Two or three possible dates"],
};
