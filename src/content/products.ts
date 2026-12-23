/**
 * The product list, from the sheet Shakti Healthcare supplied on 23 December 2026. The website, the catalogue and its PDF all read this file.
 *
 * One line is one product: name, CAS number and pharmacopoeia exactly as the sheet prints them, then the formula and the molecular
 * weight from PubChem. Add, change or remove a line here, run `npm run catalogue:pdf`, and every page follows.
 *
 * A sixth value means: the printed CAS number does not belong to this name. It is the number PubChem lists instead. Visitors see the
 * printed one with "to be confirmed". Once the company has confirmed it, correct the number and delete the sixth value.
 */
type Line = [name: string, cas: string, pharmacopoeia: string, formula: string, weight: string, check?: string];

const lists = {
  steroids: [
    ["Beclomethasone Dipropionate", "5534-09-8", "IP/BP/USP/EP", "C28H37ClO7", "521.0"],
    ["Betamethasone Dipropionate", "5593-20-4", "IP/BP/USP/EP", "C28H37FO7", "504.6"],
    ["Betamethasone Sodium Phosphate", "151-73-5", "IP/BP/USP/EP", "C22H28FNa2O8P", "516.4"],
    ["Betamethasone Acetate", "987-24-6", "BP/USP", "C24H31FO6", "434.5"],
    ["Betamethasone Valerate", "2152-44-5", "IP/BP/USP/EP", "C27H37FO6", "476.6"],
    ["Betamethasone", "378-44-9", "IP/BP/USP/EP", "C22H29FO5", "392.5"],
    ["Budesonide", "51333-22-3", "IP/BP/USP/EP", "C25H34O6", "430.5"],
    ["Clobetasol Propionate", "21522-46-7", "IP/BP/USP/EP", "C25H32ClFO5", "467.0", "25122-46-7"],
    ["Clobetasone Butyrate", "25122-57-0", "IP", "C26H32ClFO5", "479.0"],
    ["Deflazacort", "14484-47-0", "IH", "C25H31NO6", "441.5"],
    ["Desoximetasone", "382-67-2", "USP", "C22H29FO4", "376.5"],
    ["Dexamethasone", "50-02-2", "IP/BP/USP/EP", "C22H29FO5", "392.5"],
    ["Dexamethasone Sodium Phosphate", "2392-39-4", "IP/BP/USP/EP", "C22H28FNa2O8P", "516.4"],
    ["Dexamethasone Acetate", "1177-87-3", "IP/BP/USP", "C24H31FO6", "434.5"],
    ["Dutasteride", "164656-23-9", "IP/BP/USP", "C27H30F6N2O2", "528.5"],
    ["Fluocinonide", "356-12-7", "USP", "C26H32F2O7", "494.5"],
    ["Fluocinolone Acetonide", "67-73-2", "IP/BP/USP", "C24H30F2O6", "452.5"],
    ["Fluorometholone", "426-13-1", "IP/BP/USP", "C22H29FO4", "376.5"],
    ["Fluorometholone Acetate", "3801-06-7", "USP", "C24H31FO5", "418.5"],
    ["Halobetasol Propionate", "66852-54-8", "USP", "C25H31ClF2O5", "485.0"],
    ["Hydrocortisone", "50-23-7", "BP/USP/EP", "C21H30O5", "362.5"],
    ["Hydrocortisone Acetate", "50-03-2", "IP/BP/USP/EP", "C23H32O6", "404.5", "50-03-3"],
    ["Hydrocortisone Hemisuccinate", "83784-20-7", "IP/USP/BP", "C25H36O9", "480.5"],
    ["Methylprednisolone", "8343-2", "IP/BP/USP/EP", "C22H30O5", "374.5", "83-43-2"],
    ["Methylprednisolone Hemisuccinate", "2921-57-5", "USP/IP/BP", "C26H34O8", "474.5"],
    ["Methylprednisolone Acetate", "561-36-1", "IP/BP/USP/EP", "C24H32O6", "416.5", "53-36-1"],
    ["Mometasone Furoate", "83919-23-7", "IP/USP/EP/BP", "C27H30Cl2O6", "521.4"],
    ["Prednisolone Acetate", "52-21-1", "IP/BP/USP/EP", "C23H30O6", "402.5"],
    ["Prednisolone Sodium Phosphate", "125-02-0", "IP/BP/USP/EP", "C21H27Na2O8P", "484.4"],
    ["Triamcinolone", "124-94-7", "IP/BP/USP/EP", "C21H27FO6", "394.4"],
    ["Triamcinolone Acetonide", "76-25-5", "IP/BP/USP/EP", "C24H31FO6", "434.5"],
  ],
  "steroids-under-development": [
    ["Desonide", "638-94-8", "USP", "C24H32O6", "416.5"],
    ["Diflucortolone Valerate", "59198-70-8", "BP/EP", "C27H36F2O5", "478.6"],
    ["Difluprednate", "23674-86-4", "IH", "C27H34F2O7", "508.5"],
    ["Finasteride", "98319-26-7", "IP/BP/EP", "C23H36N2O2", "372.5"],
    ["Fludrocortisone Acetate", "514-36-3", "IP/BP/USP/EP", "C23H31FO6", "422.5"],
    ["Fluticasone Furoate", "397864-44-7", "USP/EP", "C27H29F3O6S", "538.6"],
    ["Fluticasone Propionate", "80874-14-2", "IP/BP/EP", "C25H31F3O5S", "500.6", "80474-14-2"],
    ["Loteprednol Etabonate", "82034-46-6", "IH", "C24H31ClO7", "466.9"],
    ["Prednisolone Sodium Metasulfobenzoate", "630-67-1", "IH", "C28H31NaO9S", "566.6"],
    ["Methylprednisolone Aceponate", "86401-95-8", "IH", "C27H36O7", "472.6"],
  ],
  vitamins: [
    ["Methylcobalamin", "13422-55-4", "IP/JP/USP", "C63H91CoN13O14P", "1344.4"],
    ["Hydroxocobalamin", "13422-51-0", "IP/USP", "C62H89CoN13O15P", "1346.4"],
    ["Hydroxocobalamin Acetate", "22465-48-1", "BP/EP", "C64H91CoN13O16P", "1388.4"],
    ["Hydroxocobalamin Chloride", "58288-50-9", "BP/EP", "C62H90ClCoN13O15P", "1382.8"],
    ["Hydroxocobalamin Sulfate", "167223-03-02", "BP/EP", "C62H91CoN13O19PS", "1444.4", "167223-03-2"],
  ],
} satisfies Record<string, Line[]>;

/** The three groups of the sheet, under the sheet's own names. `decides` is general chemistry, not a statement about one product. */
export const families = {
  steroids: {
    name: "Steroids Products",
    short: "Steroids",
    status: "Current range",
    text: "Corticosteroids, which calm inflammation and allergy, and dutasteride, which blocks an enzyme. All are built on the same four rings.",
    heading: "What decides the quality",
    decides: [
      ["Related substances", "Steroids differ by a single atom or bond. Close relatives are the hardest impurities to separate, so the laboratory looks for them by name."],
      ["Crystal form", "The same molecule can stack in more than one way, and the way it stacks decides how it dissolves."],
      ["Particle size", "Most of these substances barely dissolve in water. How fine the powder is decides how evenly it spreads through a cream, a tablet or an inhaler."],
      ["Residual solvents", "Drying has to remove the solvent without changing the crystal."],
    ],
  },
  "steroids-under-development": {
    name: "Steroids Products (Under Development)",
    short: "Under development",
    status: "Under development",
    text: "These products are still being developed. They are not available yet. Ask us how far a product has come.",
    heading: "What comes before the first delivery",
    decides: [
      ["A process that repeats", "The same recipe has to give the same powder, batch after batch, at the size of the plant."],
      ["A specification", "Each limit needs a test that can prove it, and a reason why the limit is where it is."],
      ["Stability", "Samples are stored and tested over time. Only that shows how long the material stays within its limits."],
    ],
  },
  vitamins: {
    name: "Vitamins Products",
    short: "Vitamins",
    status: "Current range",
    text: "Five forms of vitamin B12. A cobalt atom sits at the centre of each molecule and gives the crystals their deep red colour.",
    heading: "What decides the quality",
    decides: [
      ["Light", "Cobalamins break down in daylight. The less light a batch meets on its way to the drum, the better."],
      ["Water", "The crystals take up and give off water easily, so assay is calculated on the dried substance."],
      ["Related cobalamins", "One form of B12 can turn into another. The laboratory measures how much of each is present."],
    ],
  },
} as const;
export type Family = keyof typeof families;

/** What the short names on the sheet stand for. */
export const standards = {
  IP: "Indian Pharmacopoeia",
  BP: "British Pharmacopoeia",
  USP: "United States Pharmacopeia",
  EP: "European Pharmacopoeia",
  JP: "Japanese Pharmacopoeia",
  IH: "In-house specification",
} as const;
export type Standard = keyof typeof standards;

export type Product = { id: string; family: Family; name: string; cas: string; pharmacopoeia: string; formula: string; weight: string; check?: string };

export const products: Product[] = (Object.entries(lists) as [Family, Line[]][]).flatMap(([family, lines]) =>
  lines.map(([name, cas, pharmacopoeia, formula, weight, check]) => ({ id: name.toLowerCase().replace(/ /g, "-"), family, name, cas, pharmacopoeia, formula, weight, check })),
);

export const findProduct = (id: string) => products.find((product) => product.id === id);
export const inFamily = (family: Family) => products.filter((product) => product.family === family);
export const meets = ({ pharmacopoeia }: Product, standard: Standard) => pharmacopoeia.split("/").includes(standard);

/** The molecule without its ester or salt: "Betamethasone Valerate" and "Betamethasone" share one. */
export const parentOf = ({ name }: Product) => name.split(" ")[0];

/** Spaces and hyphens do not matter, so "378449" finds 378-44-9. A corrected CAS number finds its product as well. */
const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, "");
export const matches = ({ name, cas, check, family }: Product, query: string) =>
  plain([name, cas, check, family === "vitamins" && "vitamin B12"].filter(Boolean).join("|")).includes(plain(query));
