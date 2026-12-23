import type { pageVisibility } from "@/config/page-visibility";
import { made, standIn, type Photo } from "./photo";

/**
 * Every category and product page is built from this file. To add a product, add one entry to its category.
 *
 * Which products the company really supplies is still a sample (`sample: true` on the category). The chemistry is not:
 * names, CAS numbers, formulas and weights were checked against PubChem on 22 December 2026.
 */
export type Product = {
  id: string;
  name: string;
  /** Other names buyers search for. */
  alias?: string;
  cas: string;
  /** Digits, and a final n, are set as subscripts. */
  formula?: string;
  /** Grams per mole. */
  weight?: number;
  /** Enzyme Commission number, for enzymes. */
  enzyme?: string;
  form: string;
  use: string;
  text: string;
  /** The product this intermediate becomes. */
  becomes?: string;
};

export type Category = {
  /** Every category needs its own switch in src/config/page-visibility.ts. */
  id: keyof typeof pageVisibility.productCategories;
  name: string;
  /** Page title in search results. "Supplier" until the company confirms which materials it makes itself. */
  title: string;
  headline: string;
  text: string;
  about: string;
  /** What a buyer should settle before asking for a price. */
  specify: { name: string; text: string }[];
  sample?: boolean;
  /** Shown on the homepage and the product list. */
  image: Photo;
  /** Opens the category page. */
  cover: Photo;
  products: Product[];
};

export const categories: Category[] = [
  {
    id: "apis",
    name: "APIs",
    title: "Active pharmaceutical ingredients (APIs) supplier",
    sample: true,
    headline: "The part that treats.",
    text: "The compounds that give a medicine its effect.",
    about: "An active pharmaceutical ingredient, or API, is the substance in a medicine that has the effect. Everything else in the tablet is there to help it do its work.",
    specify: [
      { name: "Standard", text: "The pharmacopoeia the material has to meet, or your own specification." },
      { name: "Particle size", text: "It changes how a powder flows, presses and dissolves." },
      { name: "Crystal form", text: "Some molecules pack in more than one way, and each form can behave differently." },
      { name: "Impurities", text: "Limits for related substances, residual solvents and metals." },
      { name: "Filing", text: "The countries you will file in, and the documents each one needs." },
    ],
    image: made("products/product-api-category", "Cone of fine white powder on a pale grey surface"),
    cover: standIn("1562162135-9f64f33e623b", "Cluster of long, clear crystals against a black background"),
    products: [
      {
        id: "paracetamol",
        name: "Paracetamol",
        alias: "Acetaminophen",
        cas: "103-90-2",
        formula: "C8H9NO2",
        weight: 151.16,
        form: "White crystalline powder",
        use: "For pain and fever",
        text: "Its usual crystal form does not press into tablets well on its own, so particle size and the choice of binder matter.",
      },
      {
        id: "metformin-hydrochloride",
        name: "Metformin hydrochloride",
        alias: "Metformin HCl",
        cas: "1115-70-4",
        formula: "C4H11N5·HCl",
        weight: 165.62,
        form: "White crystalline powder",
        use: "For type 2 diabetes",
        text: "Doses are large, often 500 mg or more in one tablet, which leaves little room for other ingredients. It dissolves easily in water, so moisture has to be controlled.",
      },
      {
        id: "ibuprofen",
        name: "Ibuprofen",
        cas: "15687-27-1",
        formula: "C13H18O2",
        weight: 206.28,
        form: "White crystalline powder",
        use: "For pain and inflammation",
        text: "It melts at about 76 °C, which is low for a tablet ingredient, so heat during milling and pressing has to be kept down.",
      },
    ],
  },
  {
    id: "excipients",
    name: "Excipients",
    title: "Pharmaceutical excipients supplier",
    sample: true,
    headline: "The part that holds it together.",
    text: "The materials that carry, bind, protect and release the active ingredient.",
    about: "Most of a tablet is not medicine. Excipients give it size, hold it together, stop it sticking to the press and decide how quickly it breaks up.",
    specify: [
      { name: "Function", text: "Filler, binder, lubricant or something else. It decides which grades to look at." },
      { name: "Grade", text: "Grades that meet the same standard can still flow and press differently." },
      { name: "Particle size and density", text: "Both affect mixing, die filling and tablet weight." },
      { name: "Origin", text: "Animal, vegetable or mineral, and any statements you need about it." },
      { name: "Moisture", text: "A limit that suits the active ingredient next to it." },
    ],
    image: made("products/product-excipients-category", "Mound of coarse white granules on a pale grey surface"),
    cover: standIn("1581268497144-60ac8f9de879", "White powder falling from a sieve into a bowl"),
    products: [
      {
        id: "microcrystalline-cellulose",
        name: "Microcrystalline cellulose",
        alias: "MCC",
        cas: "9004-34-6",
        formula: "(C6H10O5)n",
        form: "White powder",
        use: "Binder and filler for tablets",
        text: "Purified cellulose, usually from wood pulp. It binds well when pressed dry. Grades differ mainly in particle size, density and moisture.",
      },
      {
        id: "lactose-monohydrate",
        name: "Lactose monohydrate",
        alias: "Milk sugar",
        cas: "64044-51-5",
        formula: "C12H22O11·H2O",
        weight: 360.31,
        form: "White crystalline powder",
        use: "Filler for tablets and capsules",
        text: "Milk sugar that holds one molecule of water for each molecule of lactose. Milled, sieved and spray-dried grades flow and press differently.",
      },
      {
        id: "magnesium-stearate",
        name: "Magnesium stearate",
        cas: "557-04-0",
        formula: "C36H70MgO4",
        weight: 591.2,
        form: "Very fine white powder",
        use: "Lubricant for tablets and capsules",
        text: "A small amount stops powder sticking to the press. Too much, or mixing for too long, can slow how fast a tablet dissolves.",
      },
    ],
  },
  {
    id: "intermediates",
    name: "Intermediates",
    title: "Pharmaceutical intermediates supplier",
    sample: true,
    headline: "The step before.",
    text: "The compounds formed on the way to an active ingredient.",
    about: "An active ingredient is built in steps. An intermediate is the material at the end of one step and the start of the next, so its quality carries forward.",
    specify: [
      { name: "Route", text: "The process it feeds, because its impurities travel with it." },
      { name: "Purity", text: "The assay, and the impurities your next step cannot remove." },
      { name: "Physical form", text: "Crystal, powder, flake, melt or solution." },
      { name: "Safety", text: "Hazards, transport class and the packing they call for." },
      { name: "Quantity", text: "A trial amount first, then the monthly volume you expect." },
    ],
    image: standIn("1758426637739-fcb6eea3f4d8", "Rows of stoppered glass reagent bottles"),
    cover: standIn("1791825781535-9c220052b508", "Three round glass flasks standing in low sunlight"),
    products: [
      {
        id: "4-aminophenol",
        name: "4-Aminophenol",
        alias: "Para-aminophenol, PAP",
        cas: "123-30-8",
        formula: "C6H7NO",
        weight: 109.13,
        form: "White to pale brown crystals",
        use: "Made into paracetamol",
        text: "One reaction, with acetic anhydride, turns it into paracetamol. It darkens in air and light, so packing and storage matter.",
        becomes: "paracetamol",
      },
      {
        id: "dicyandiamide",
        name: "Dicyandiamide",
        alias: "Cyanoguanidine, DCD, DCDA",
        cas: "461-58-5",
        formula: "C2H4N4",
        weight: 84.08,
        form: "White crystalline powder",
        use: "Made into metformin",
        text: "Heated with dimethylamine hydrochloride, it forms metformin hydrochloride.",
        becomes: "metformin-hydrochloride",
      },
      {
        id: "isobutylbenzene",
        name: "Isobutylbenzene",
        alias: "IBB",
        cas: "538-93-2",
        formula: "C10H14",
        weight: 134.22,
        form: "Colourless, flammable liquid",
        use: "Made into ibuprofen",
        text: "It is the ring and side chain of ibuprofen before the acid group is added.",
        becomes: "ibuprofen",
      },
    ],
  },
  {
    id: "solvents",
    name: "Solvents",
    title: "Solvents for pharmaceutical manufacturing",
    sample: true,
    headline: "The liquid behind the reaction.",
    text: "Liquids for reaction, extraction, crystallisation and cleaning.",
    about: "A solvent carries a reaction, then leaves. How clean it is, and how completely it can be removed, shows up in the finished material.",
    specify: [
      { name: "Water content", text: "A trace of water can decide whether a reaction works." },
      { name: "Residue", text: "What is left behind when the solvent evaporates." },
      { name: "Residual solvent class", text: "Where the solvent sits in the ICH Q3C guideline." },
      { name: "Packing", text: "Drum, intermediate bulk container or road tanker." },
      { name: "Transport", text: "Rules for flammable liquids on your route and at your site." },
    ],
    image: made("products/product-solvents-category", "Glass beaker of clear liquid on a pale grey surface"),
    cover: standIn("1617155093730-a8bf47be792d", "Gloved hand holding a beaker of clear liquid"),
    products: [
      {
        id: "isopropyl-alcohol",
        name: "Isopropyl alcohol",
        alias: "2-Propanol, isopropanol, IPA",
        cas: "67-63-0",
        formula: "C3H8O",
        weight: 60.1,
        form: "Colourless, flammable liquid",
        use: "Crystallisation, washing and cleaning",
        text: "It mixes fully with water, which helps to bring a product out of solution. It boils at about 82 °C. ICH Q3C places it in Class 3, solvents with low toxic potential.",
      },
      {
        id: "acetone",
        name: "Acetone",
        alias: "2-Propanone",
        cas: "67-64-1",
        formula: "C3H6O",
        weight: 58.08,
        form: "Colourless, flammable liquid",
        use: "Reaction, washing and cleaning",
        text: "It evaporates quickly and mixes fully with water. It boils at about 56 °C. ICH Q3C places it in Class 3, solvents with low toxic potential.",
      },
      {
        id: "ethyl-acetate",
        name: "Ethyl acetate",
        cas: "141-78-6",
        formula: "C4H8O2",
        weight: 88.11,
        form: "Colourless, flammable liquid",
        use: "Extraction and crystallisation",
        text: "It only partly mixes with water, so it settles into a layer of its own. It boils at about 77 °C. ICH Q3C places it in Class 3, solvents with low toxic potential.",
      },
    ],
  },
  {
    id: "enzymes",
    name: "Enzymes",
    title: "Papain, bromelain and serratiopeptidase supplier",
    sample: true,
    headline: "For formulas that need something different.",
    text: "Biological materials for formulas that need them.",
    about: "Some materials are grown rather than synthesised. The three here are enzymes: one from papaya, one from pineapple and one from fermentation.",
    specify: [
      { name: "Activity", text: "Enzymes are bought by activity, so agree the units and the test method." },
      { name: "Source", text: "The plant or organism, and the documents you need about it." },
      { name: "Carrier", text: "Whether the activity is adjusted with another ingredient, and which one." },
      { name: "Microbial limits", text: "Natural sources need their own limits." },
      { name: "Storage", text: "Heat and moisture reduce activity, so agree the conditions in transit too." },
    ],
    image: made("products/product-specialty-category", "Pile of pale, porous flakes on a pale grey surface"),
    cover: standIn("1582623658421-055bcb9360a9", "Close view of pineapple skin, the plant bromelain comes from"),
    products: [
      {
        id: "papain",
        name: "Papain",
        cas: "9001-73-4",
        enzyme: "3.4.22.2",
        form: "White to light brown powder",
        use: "Enzyme that breaks down protein",
        text: "Taken from the milky juice of unripe papaya. Two suppliers may measure its activity in different units, so compare the method before the price.",
      },
      {
        id: "bromelain",
        name: "Bromelain",
        cas: "9001-00-7",
        enzyme: "3.4.22.32",
        form: "Light brown powder",
        use: "Enzyme that breaks down protein",
        text: "A mixture of enzymes from pineapple, mostly from the stem. Heat and moisture reduce its activity.",
      },
      {
        id: "serratiopeptidase",
        name: "Serratiopeptidase",
        alias: "Serrapeptase",
        cas: "37312-62-2",
        enzyme: "3.4.24.40",
        form: "Off-white powder",
        use: "Enzyme that breaks down protein",
        text: "Made by fermentation. Stomach acid destroys it, so finished tablets usually carry an acid-resistant coating.",
      },
    ],
  },
];

export const range = {
  title: "What we make",
  lead: "Raw materials for pharmaceutical manufacturers, in five categories.",
  /** One line for every product page. */
  supply: "[Grades, pack sizes, lead times and minimum quantities to confirm]",
};

const all = categories.flatMap((category) => category.products.map((product) => ({ ...product, category })));

/** A category name inside a sentence. "APIs" keeps its capitals. */
export const inSentence = (name: string) => (/[A-Z]{2}/.test(name) ? name : name.toLowerCase());

/** What the homepage shows of each category. Only this reaches the browser, not the whole catalogue. */
export const summaries = categories.map(({ id, name, headline, text, image, sample, products }) => ({
  id,
  name,
  headline,
  text,
  image,
  sample,
  link: `See all ${inSentence(name)}`,
  products: products.map((product) => product.name).join(", "),
}));

export const findCategory = (id: string) => categories.find((category) => category.id === id);
export const findProduct = (id: string) => all.find((product) => product.id === id);
/** The intermediate a product is made from, if it is in the range. */
export const madeFrom = (id: string) => all.find((product) => product.becomes === id);
export const productPath = (product: { id: string; category: { id: string } }) => `/products/${product.category.id}/${product.id}`;
