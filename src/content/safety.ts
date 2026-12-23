import { sample } from "@/lib/sample";

export const layers = [
  { title: "Design it out", text: "The safest hazard is the one that is not there. We look for a milder reagent, a smaller inventory or a lower temperature first." },
  { title: "Contain it", text: "Closed charging, extraction at the source and earthed equipment keep solvent, dust and static apart." },
  { title: "Control it", text: "Interlocks, alarms and emergency cooling act when a reaction leaves its range." },
  { title: "Be ready for it", text: "Relief systems, fire water, first aid and drills cover what is left. Everyone on site knows the assembly point, visitors included." },
] as const;

export const streams = [
  { name: "Solvent", what: "Used solvent is distilled and tested, and goes back to the same process step when it meets its own specification.", value: sample("85 percent recovered and used again") },
  { name: "Water", what: "Process water is separated from rain and cooling water, then treated before it leaves the plant or is used again.", value: sample("Own treatment plant, 150 m³ a day") },
  { name: "Air", what: "Scrubbers and condensers catch vapour at the vessel, before it reaches a stack.", value: sample("Measured every month against the permit") },
  { name: "Solid waste", what: "Each residue has a code, a container and an authorised destination. The paperwork follows it to the end.", value: sample("Two authorised partners, permits on file") },
  { name: "Energy", what: "Steam, cooling and air handling use the most. They are the first place to look for savings.", value: sample("Target: 10 percent less energy per tonne by 2028") },
] as const;

export const people = [
  { title: "A permit before the work", text: "Hot work, confined spaces and electrical isolation start with a signed permit." },
  { title: "A right to stop", text: "Anyone may stop a job that looks unsafe. Nobody has to justify it first." },
  { title: "Exposure that is measured", text: "Dust and vapour are checked at the workplace, and the result decides the protection." },
  { title: "Near misses that count", text: "An event that almost happened is reported and studied like one that did." },
] as const;

export const figures = [
  ["Lost-time injuries, last 12 months", sample("0")],
  ["Hours of safety training per person", sample("32 a year")],
  ["Last emergency drill", sample("14 November 2026")],
  ["Environmental consent", sample("Consent SAMPLE-0008")],
] as const;
