import { standIn } from "./photo";

export const about = {
  title: "We supply the people who make medicine.",
  lead: "Active ingredients, excipients, intermediates and solvents, made and tested for pharmaceutical manufacturers.",
  image: standIn("1721352192940-b3430ffb713b", "Technicians in protective clothing working at a long steel table"),
};

export const story = {
  title: "A material is only useful if the next batch is the same.",
  body: [
    "A tablet maker sets up a process around one material. If the powder changes, so does the tablet. That is why our customers judge us on the tenth delivery, not the first.",
    "We keep the range narrow, the records complete and the people who can answer a question easy to reach.",
  ],
  sample: true,
  image: standIn("1602860109338-fbb8ed9b8068", "Row of identical silver storage silos"),
};

export const purpose = {
  image: standIn("1771678039697-be711cc352e0", "Bright white hall with a row of columns"),
  items: [
    { name: "Vision", text: "To be the supplier a quality manager recommends without being asked." },
    { name: "Mission", text: "To make pharmaceutical materials that behave the same way every time, and to prove it on paper." },
  ],
  sample: true,
};

export const promises = {
  title: "How we work",
  items: [
    { name: "We say what we can prove.", text: "If a document does not exist, we tell you that instead of promising it." },
    { name: "We tell you before we change.", text: "A new site, route or supplier can affect your product, so you hear about it first." },
    { name: "We answer with a person.", text: "Technical questions go to someone who works with the material." },
    { name: "We stop when something is wrong.", text: "Anyone on the line can hold a batch until a question is answered." },
  ],
  sample: true,
};

/** Sample years, in step with the sample figures on the homepage. Never add certificates or approvals here as samples. */
export const journey = {
  title: "How we got here",
  items: [
    { year: "2008", text: "The first plant opens with a single product line." },
    { year: "2013", text: "Solvents and intermediates join the range." },
    { year: "2018", text: "A second site opens." },
    { year: "2022", text: "The research laboratory moves into its own building." },
  ],
  sample: true,
};

/** Roles only. Never add a sample name or portrait. */
export const leadership = {
  title: "Who answers for what",
  people: [
    { role: "Managing director", name: "[Name to confirm]", text: "Supply commitments and long-term agreements" },
    { role: "Head of quality", name: "[Name to confirm]", text: "Batch release, audits and customer complaints" },
    { role: "Head of manufacturing", name: "[Name to confirm]", text: "Production, engineering and safety" },
    { role: "Head of research", name: "[Name to confirm]", text: "New products, methods and technology transfer" },
  ],
};
