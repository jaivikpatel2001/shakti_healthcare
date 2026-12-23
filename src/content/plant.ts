import { sample } from "@/lib/sample";

/** The four numbers on the homepage and the infrastructure page. `value` is a whole number, because it counts up. */
export const plantCounts = [
  { value: sample(24), unit: "", label: "Reactors, from 250 to 10,000 litres" },
  { value: sample(120), unit: "m³", label: "Reactor volume in total" },
  { value: sample(640), unit: "t", label: "Finished material a year" },
  { value: sample(180), unit: "", label: "People on three shifts" },
];

/** The rooms of the walk through the plant, in the order a material meets them. */
export const walk = [
  { photo: "tanks", name: "Reactors behind closed lids", text: "Reaction, crystallisation and separation stay inside closed vessels and pipes from the first charge.", fact: sample("24 vessels, 250 to 10,000 litres") },
  { photo: "floor", name: "Clean rooms for open powder", text: "Drying, milling and packing open the product, so the room protects it: sealed surfaces, filtered air, rising pressure.", fact: sample("1,200 m² of clean area") },
  { photo: "autosampler", name: "A laboratory next door", text: "Samples travel a few minutes, not a few days. The next step waits for the result.", fact: sample("Open on all three shifts") },
  { photo: "utilities", name: "The machines behind the machines", text: "Water, steam, cooling, nitrogen and vacuum decide what a reactor can do.", fact: sample("Back-up power for every stirrer") },
] as const;

/** The nameplate on the infrastructure page. */
export const plantFigures = [
  ["Reactor volume, total", sample("120,000 litres")],
  ["Reactors, number and size", sample("24 vessels, 250 to 10,000 litres")],
  ["Materials of construction", sample("Glass-lined steel and stainless steel 316L")],
  ["Temperature and pressure range", sample("-20 to 180 °C, full vacuum to 6 bar")],
  ["Clean areas for finished powder", sample("1,200 m², ISO 14644-1 class 8")],
  ["Output per year", sample("640 tonnes")],
] as const;

/** How a material crosses the plant. `zone` picks the shade: the darker, the more protected. */
export const flow = [
  { name: "Receipt", zone: "open", text: "Containers are cleaned, counted and given a quarantine label." },
  { name: "Quarantine store", zone: "store", text: "Material waits, separated from released stock, while the laboratory tests a sample." },
  { name: "Weighing", zone: "store", text: "Extracted booths protect the operator from dust and the material from the operator." },
  { name: "Production", zone: "process", text: "Closed vessels and pipes. Solvents and gases are handled in areas classified for them." },
  { name: "Powder area", zone: "clean", text: "Drying, milling and packing in filtered air, held at a higher pressure than the corridor outside." },
  { name: "Finished store", zone: "store", text: "Drums wait in quarantine, then move to a released area once quality has signed." },
] as const;

export const utilities = [
  { name: "Purified water", why: "Used in the last steps and for final rinses, so it is sampled at the point of use and not only at the plant that makes it.", value: sample("Reverse osmosis and deionisation, 5,000 litres an hour") },
  { name: "Filtered air", why: "Air handling keeps dust in, keeps contamination out and holds the pressure steps between rooms.", value: sample("HEPA H14 filters, 20 air changes an hour") },
  { name: "Nitrogen", why: "Displaces air above flammable solvents, and protects materials that react with oxygen.", value: sample("Made on site, 99.9 percent pure") },
  { name: "Steam and hot oil", why: "Heat the reactor jackets. The highest temperature available sets which reactions a plant can run.", value: sample("Steam at 6 bar, hot oil up to 220 °C") },
  { name: "Chilled water and brine", why: "Take heat away. The lowest steady temperature decides which crystallisations are possible.", value: sample("Chilled water at 7 °C, brine down to -20 °C") },
  { name: "Vacuum", why: "Lowers the boiling point of solvents, so drying and distillation stay gentle.", value: sample("Down to 5 mbar in the dryers") },
  { name: "Back-up power", why: "Keeps stirring, cooling and extraction alive if the mains fail during a reaction.", value: sample("Two generators of 500 kVA") },
] as const;

export const cleanArea = [
  { title: "People", text: "Changing rooms separate street clothes from plant clothes. Each room has its own dress code, posted on its door." },
  { title: "Pressure", text: "Air flows from the cleanest room outwards. Gauges at the doors are read and recorded each shift." },
  { title: "Surfaces", text: "Sealed floors, coved corners and flush panels leave powder nowhere to settle." },
  { title: "Changeover", text: "Between products, equipment is cleaned, inspected and tested by swab or rinse sample. The previous product has to be gone, and shown to be gone." },
] as const;
