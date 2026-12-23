import { sample } from "@/lib/sample";

/** Sample numbers, so the table can be reviewed. Nothing here may say more than a certificate says: replace each one with the real document, or delete the row. */
export const certificates = [
  { name: "Drug manufacturing licence", covers: "The legal right to make these materials at this site", value: sample("Licence SAMPLE-0001, valid to 31 December 2028") },
  { name: "Good manufacturing practice (GMP)", covers: "Production and control of active ingredients", value: sample("Certificate SAMPLE-0002, valid to 30 June 2028") },
  { name: "ISO 9001", covers: "Quality management", value: sample("Certificate SAMPLE-0003, valid to 31 March 2028") },
  { name: "ISO 14001", covers: "Environmental management", value: sample("Certificate SAMPLE-0004, valid to 31 March 2028") },
  { name: "ISO 45001", covers: "Health and safety at work", value: sample("Certificate SAMPLE-0005, valid to 31 March 2028") },
  { name: "Drug master files and certificates of suitability", covers: "Registration of a material with an authority abroad", value: sample("Filings SAMPLE-0006 and SAMPLE-0007") },
] as const;

export const guidelines = [
  { name: "ICH Q7", text: "Good manufacturing practice for active pharmaceutical ingredients. The base document for a plant like this one." },
  { name: "ICH Q3A, Q3C and Q3D", text: "Limits for impurities from the synthesis, for residual solvents and for elemental impurities." },
  { name: "ICH Q9 and Q10", text: "Quality risk management, and the quality system around it." },
  { name: "Pharmacopoeias", text: "The Indian, European, British and United States monographs that set the tests for a named material." },
] as const;

export const documents = [
  "Certificate of analysis",
  "Specification and test methods",
  "Safety data sheet",
  "Process flow diagram",
  "Impurity and residual solvent statement",
  "Stability summary",
  "Quality questionnaire",
  "Certificates and licences",
] as const;

export const audit = [
  { when: "Before", title: "Agree the scope", text: "You name the material, the standard you audit against and the areas you want to see. We send an agenda and the documents to read first." },
  { when: "On the day", title: "Walk the line", text: "You follow the material from receipt to the finished store, open any batch record and speak to the people who signed it." },
  { when: "After", title: "Close the findings", text: "You send the report. We answer each finding with a cause, an action, an owner and a date." },
] as const;

export const auditAreas = ["Stores and weighing", "Production", "Powder area", "Laboratory", "Utilities and water", "Batch records and quality system", "Safety and environment"] as const;
