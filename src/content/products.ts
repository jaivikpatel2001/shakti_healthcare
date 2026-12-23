import { sample } from "@/lib/sample";

/**
 * The list of materials is a sample until the company sends its own. The chemistry is real: CAS numbers, formulas and weights were
 * checked against PubChem on 23 December 2026, and the routes are the textbook ones, not the company's.
 */

export const families = {
  actives: { name: "Active ingredients", one: "Active ingredient", text: "The substance in a medicine that treats the patient. Made under good manufacturing practice from the defined starting material onwards.",
    decides: [["Related substances", "Every impurity above its threshold is named, measured and held below its limit."], ["Crystal form", "The same molecule can stack in more than one way, and the way it stacks decides how it dissolves."], ["Residual solvents", "Drying has to remove the solvent without changing the crystal."], ["Particle size", "It decides how the powder flows, mixes and dissolves in your own process."]],
  },
  intermediates: { name: "Intermediates", one: "Intermediate", text: "The step before the active ingredient. Making it ourselves means its impurities are known before they can reach the next reaction.",
    decides: [["Position of each group", "A group on the wrong atom gives a twin of the molecule that the next step cannot tell apart."], ["What is left over", "Unused starting material travels on. It is easiest to remove here, where nothing else depends on it yet."], ["Water content", "Many next steps fail when the intermediate is damp, so drying ends on a test and not on a clock."]],
  },
  minerals: { name: "Mineral salts", one: "Mineral salt", text: "Inorganic salts precipitated from solution, used as fillers, antacids and mineral sources.",
    decides: [["Elemental impurities", "Lead, cadmium, arsenic and mercury come in with the raw material, so the source is chosen and tested first."], ["Shape and density", "Two powders with the same assay can fill a tablet press very differently."], ["Washing", "The by-product is a dissolved salt. Washing continues until the test says it is gone."]],
  },
} as const;
export type Family = keyof typeof families;

export type Product = {
  id: string;
  name: string;
  alias?: string;
  family: Family;
  cas: string;
  formula: string;
  weight: string;
  use: string;
  text: string;
  route: { from: string[]; step: string; watch: string };
  tests: string[];
};

/** The same for every material until each one has its own data sheet. */
export const packing = [
  ["Grade", sample("IP, BP, Ph. Eur. or USP, as your specification asks")],
  ["Pack", sample("25 kg fibre drum with two polyethylene liners")],
  ["Storage and retest", sample("Below 30 °C, dry and out of the light. Retest after 36 months")],
];

export const products: Product[] = sample([
  {
    id: "aspirin",
    name: "Aspirin",
    alias: "Acetylsalicylic acid",
    family: "actives",
    cas: "50-78-2",
    formula: "C9H8O4",
    weight: "180.16",
    use: "Relieves pain and fever, and keeps platelets from clotting",
    text: "White crystals or powder that slowly break down in moist air, so drying, packing and storage matter as much as the reaction.",
    route: { from: ["Salicylic acid", "Acetic anhydride"], step: "Acetylation", watch: "Moisture splits aspirin back into salicylic acid, so free salicylic acid is followed from the reactor to the drum." },
    tests: ["Assay", "Free salicylic acid", "Related substances", "Loss on drying", "Particle size"],
  },
  {
    id: "metronidazole",
    name: "Metronidazole",
    alias: "2-Methyl-5-nitroimidazole-1-ethanol",
    family: "actives",
    cas: "443-48-1",
    formula: "C6H9N3O3",
    weight: "171.15",
    use: "Treats infections caused by anaerobic bacteria and protozoa",
    text: "White to yellowish crystalline powder that darkens in light, so it is handled and packed away from it.",
    route: { from: ["2-Methyl-5-nitroimidazole", "Ethylene oxide"], step: "Hydroxyethylation", watch: "The starting imidazole is also the main impurity to remove, so conversion and crystallisation decide the result." },
    tests: ["Assay", "Related substances", "Residual ethylene oxide", "Loss on drying", "Appearance of solution"],
  },
  {
    id: "diclofenac-sodium",
    name: "Diclofenac sodium",
    family: "actives",
    cas: "15307-79-6",
    formula: "C14H10Cl2NNaO2",
    weight: "318.13",
    use: "Reduces pain and inflammation",
    text: "White to slightly yellowish powder that takes up water from the air. The sodium salt forms in the last step.",
    route: { from: ["Diclofenac lactam", "Sodium hydroxide"], step: "Ring opening", watch: "Unreacted lactam is a named impurity in the pharmacopoeia, so the reaction runs until the laboratory confirms it has gone." },
    tests: ["Assay", "Related substances", "Clarity and colour of solution", "pH", "Loss on drying"],
  },
  {
    id: "salicylic-acid",
    name: "Salicylic acid",
    alias: "2-Hydroxybenzoic acid",
    family: "intermediates",
    cas: "69-72-7",
    formula: "C7H6O3",
    weight: "138.12",
    use: "Starting material for aspirin",
    text: "Fine white needles or powder. Its purity sets the ceiling for the aspirin made from it.",
    route: { from: ["Sodium phenoxide", "Carbon dioxide"], step: "Carboxylation, then acidification", watch: "Temperature steers the reaction to the right position on the ring. Phenol left behind has to be washed out." },
    tests: ["Assay", "Related substances", "Phenol", "Chlorides and sulfates", "Loss on drying"],
  },
  {
    id: "2-methyl-5-nitroimidazole",
    name: "2-Methyl-5-nitroimidazole",
    alias: "2-Methyl-4(5)-nitroimidazole",
    family: "intermediates",
    cas: "696-23-1",
    formula: "C4H5N3O2",
    weight: "127.10",
    use: "Intermediate for metronidazole and related nitroimidazoles",
    text: "Off-white to pale yellow powder that carries the ring and the nitro group into the final molecule.",
    route: { from: ["2-Methylimidazole", "Nitric acid"], step: "Nitration", watch: "Nitration gives off heat, so the acid goes in slowly and cooling capacity is proven before the first batch." },
    tests: ["Assay", "Related substances", "Water content", "Sulfated ash"],
  },
  {
    id: "diclofenac-lactam",
    name: "Diclofenac lactam",
    alias: "1-(2,6-Dichlorophenyl)indolin-2-one",
    family: "intermediates",
    cas: "15362-40-0",
    formula: "C14H9Cl2NO",
    weight: "278.13",
    use: "Last intermediate before diclofenac",
    text: "Crystalline solid that can be purified thoroughly before the final step, where there is less room to correct anything.",
    route: { from: ["2-Chloro-N-(2,6-dichlorophenyl)-N-phenylacetamide", "Aluminium chloride"], step: "Ring closure", watch: "The aluminium has to be washed out completely, because the next step is the active ingredient itself." },
    tests: ["Assay", "Related substances", "Residual aluminium", "Loss on drying"],
  },
  {
    id: "calcium-hydrogen-phosphate",
    name: "Calcium hydrogen phosphate",
    alias: "Dibasic calcium phosphate, anhydrous",
    family: "minerals",
    cas: "7757-93-9",
    formula: "CaHPO4",
    weight: "136.06",
    use: "Filler for tablets and capsules, and a source of calcium",
    text: "White powder that does not take up water and flows well at the right particle size.",
    route: { from: ["Phosphoric acid", "Calcium hydroxide"], step: "Neutralisation", watch: "Acidity and temperature decide whether the anhydrous form or the dihydrate falls out of solution." },
    tests: ["Assay", "Loss on ignition", "Elemental impurities", "Acid-insoluble matter", "Particle size"],
  },
  {
    id: "calcium-carbonate",
    name: "Calcium carbonate",
    alias: "Precipitated calcium carbonate",
    family: "minerals",
    cas: "471-34-1",
    formula: "CaCO3",
    weight: "100.09",
    use: "Antacid, source of calcium and tablet filler",
    text: "Fine white powder. Precipitation gives an even particle shape that ground limestone cannot match.",
    route: { from: ["Calcium hydroxide", "Carbon dioxide"], step: "Carbonation", watch: "Gas flow and temperature set the crystal shape, and the shape sets the bulk density a tablet press sees." },
    tests: ["Assay", "Magnesium and alkali metals", "Elemental impurities", "Loss on drying", "Bulk density"],
  },
  {
    id: "magnesium-hydroxide",
    name: "Magnesium hydroxide",
    family: "minerals",
    cas: "1309-42-8",
    formula: "Mg(OH)2",
    weight: "58.32",
    use: "Antacid and laxative",
    text: "Fine white powder, almost insoluble in water. Usually finished as a powder or a wet paste for suspensions.",
    route: { from: ["Magnesium chloride", "Sodium hydroxide"], step: "Precipitation", watch: "The by-product is table salt dissolved in the liquid. Washing continues until chloride is below its limit." },
    tests: ["Assay", "Chlorides", "Soluble substances", "Elemental impurities", "Loss on ignition"],
  },
]);

export const findProduct = (id: string) => products.find((product) => product.id === id);

/** Spaces and hyphens do not matter, so "50782" finds 50-78-2. */
const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, "");
export const matches = ({ name, alias, cas, use }: Product, query: string) => plain([name, alias, cas, use].join("|")).includes(plain(query));
