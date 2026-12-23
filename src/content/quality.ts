import { made, standIn } from "./photo";

export const quality = {
  title: "How we know a batch is right.",
  lead: "Assurance sets the rules, control tests the material, and a batch is released only when both agree.",
  image: made("quality/home-quality-laboratory", "One capped glass vial of clear liquid on a steel bench"),
  document: made("insights/home-insight-01", "Blank sheets of paper held by a steel clip, beside a steel ruler"),
};

export const teams = [
  {
    name: "Quality assurance",
    text: "The system around the work. It covers written procedures, training, suppliers, change control, deviations and audits.",
    image: standIn("1730072454467-57b0858a38e2", "Numbered white binders filed in rows"),
  },
  {
    name: "Quality control",
    text: "The checks on the work. The laboratory samples and tests incoming materials, batches in progress and finished product.",
    image: standIn("1614934273038-8829c68de36c", "Capped glass vials in the tray of a laboratory instrument"),
  },
];

export const tests = {
  title: "Six questions for every powder",
  items: [
    { question: "Is it the right material?", name: "Identity", text: "Infrared light gives each compound its own pattern, which is compared with a reference." },
    { question: "How much of it is the material?", name: "Assay", text: "Titration or liquid chromatography measures the main compound." },
    { question: "What else is in it?", name: "Related substances", text: "Liquid chromatography separates the main compound from its impurities." },
    { question: "Is any solvent left?", name: "Residual solvents", text: "Gas chromatography finds traces left from the process." },
    { question: "How much water does it hold?", name: "Water content", text: "Karl Fischer titration measures it directly." },
    { question: "How fine is it?", name: "Particle size", text: "Laser diffraction or a stack of sieves shows the spread of sizes." },
  ],
  note: "The tests for a product come from its specification, so the list varies.",
};

export const trace = {
  title: "Follow a drum backwards.",
  text: "Traceability means that any drum can be followed back to everything that went into it.",
  steps: [
    { name: "The drum", text: "Its label gives the product, batch number, weight and retest date." },
    { name: "The release", text: "Who approved the batch, when, and the certificate of analysis they approved." },
    { name: "The results", text: "Each test with its raw data, method, instrument and analyst." },
    { name: "The batch record", text: "Every quantity, time and temperature, signed as the work was done." },
    { name: "The equipment", text: "What was used, and the cleaning record from before." },
    { name: "The raw materials", text: "Each lot, its supplier and its own test results." },
  ],
  image: standIn("1569235186275-626cb53b83ce", "Open drawer of a card index filled with records"),
};

/** Never add a sample certificate. Each entry needs its number, scope, issuer and expiry date. */
export const certificates = {
  title: "Certificates and regulatory",
  text: "A certificate belongs here only with its number, scope, issuer and expiry date, so you can check it with the body that issued it.",
  note: "[Certificates, licences, inspection history and filings to confirm]",
};
