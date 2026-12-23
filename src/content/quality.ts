export const statuses = [
  { name: "Quarantine", colour: "#f2c230", done: 0, text: "Received or just packed. Nobody may use it, move it into production or send it out." },
  { name: "Under test", colour: "#ee9448", done: 1, text: "Sampled. The laboratory is comparing it with its specification." },
  { name: "Approved", colour: "#2a9d63", done: 3, text: "The quality unit has read the results and the batch record, and has signed." },
  { name: "Rejected", colour: "#d5463c", done: 3, text: "It failed. It is locked away, investigated, then reprocessed under a procedure or destroyed." },
] as const;

/** What a label has to show before the next one may replace it. `done` above counts how many are ticked. */
export const checks = ["Sampled", "Tested", "Signed by quality"];

export const gates = [
  { title: "Raw materials", when: "Before anything is weighed", text: "Each delivery is quarantined, sampled and identified. Only a released batch may be charged.", evidence: ["Identity test", "Results against the specification", "Sampling record"] },
  { title: "In process", when: "While the batch runs", text: "The laboratory tests samples from the vessel, the centrifuge and the dryer. The next step waits for the result.", evidence: ["Conversion", "Impurity profile", "Moisture and solvent"] },
  { title: "Finished batch", when: "After packing", text: "A sample from the packed batch goes through the full specification, and a retained sample is kept.", evidence: ["Full analysis", "Certificate of analysis", "Retained sample"] },
  { title: "Batch record", when: "Before release", text: "A person who did not make the batch reads every page: weights, times, temperatures, deviations and signatures.", evidence: ["Reviewed batch record", "Closed deviations", "Release signature"] },
] as const;

export const units = [
  { name: "Quality control", role: "tests", text: "The laboratory. It samples, analyses, watches stability and reports what the instruments say." },
  { name: "Quality assurance", role: "decides", text: "Independent of production. It approves procedures, reviews records, investigates and holds the final signature." },
] as const;

export const methods = [
  { name: "Chromatography", use: "Assay and related substances", kit: "Liquid and gas chromatographs" },
  { name: "Spectroscopy", use: "Identity", kit: "Infrared and ultraviolet instruments" },
  { name: "Thermal and X-ray methods", use: "Crystal form", kit: "Calorimeter, X-ray powder diffraction" },
  { name: "Moisture", use: "Water content and loss on drying", kit: "Karl Fischer titrator, drying oven" },
  { name: "Particle size", use: "Distribution after milling", kit: "Laser diffraction, sieves" },
  { name: "Elemental impurities", use: "Metals from catalysts and raw materials", kit: "Plasma or atomic absorption instrument" },
] as const;

export const system = [
  { title: "Deviations", text: "Anything that did not go as written is recorded on the day, investigated to its cause and closed before the batch is released." },
  { title: "Change control", text: "A new source for a starting material, a new vessel or a new test method is assessed first. Customers hear about changes that affect them." },
  { title: "Stability", text: "Retained batches are stored under controlled conditions and tested over time. The results set the retest date on the label." },
  { title: "Complaints and recalls", text: "Each complaint gets a written answer. Batch numbers link a finished drum back to its raw materials, so a recall can be exact." },
  { title: "Training", text: "Operators and analysts are qualified for each task before they do it alone, and requalified on a schedule." },
  { title: "Self-inspection", text: "We audit our own departments on a plan, with the same questions a customer or an inspector would ask." },
] as const;
