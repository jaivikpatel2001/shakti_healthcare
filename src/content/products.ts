/**
 * The product list. The website, the catalogue and its PDF all read this file. It comes from two lists of Shakti Healthcare: the sheet of
 * 23 December 2026 and the photographs of 2 January 2027. What was unclear on them is written down in docs/catalogue.md.
 *
 * One line is one product: name, CAS number and pharmacopoeia as the lists print them, then the formula and the molecular weight of the
 * pure substance from PubChem. Empty text means: not on the list, or a mixture without one formula. Add, change or remove a line here,
 * run `npm run catalogue:pdf`, and every page follows.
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
    ["Clobetasol Propionate", "25122-46-7", "IP/BP/USP/EP", "C25H32ClFO5", "467.0"],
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
    ["Hydrocortisone Acetate", "50-03-3", "IP/BP/USP/EP", "C23H32O6", "404.5"],
    ["Hydrocortisone Hemisuccinate", "83784-20-7", "IP/USP/BP", "C25H36O9", "480.5"],
    ["Methylprednisolone", "83-43-2", "IP/BP/USP/EP", "C22H30O5", "374.5"],
    ["Methylprednisolone Hemisuccinate", "2921-57-5", "USP/IP/BP", "C26H34O8", "474.5"],
    ["Methylprednisolone Acetate", "53-36-1", "IP/BP/USP/EP", "C24H32O6", "416.5"],
    ["Mometasone Furoate", "83919-23-7", "IP/USP/EP/BP", "C27H30Cl2O6", "521.4"],
    ["Prednisolone Acetate", "52-21-1", "IP/BP/USP/EP", "C23H30O6", "402.5"],
    ["Prednisolone Sodium Phosphate", "125-02-0", "IP/BP/USP/EP", "C21H27Na2O8P", "484.4"],
    ["Triamcinolone", "124-94-7", "IP/BP/USP/EP", "C21H27FO6", "394.4"],
    ["Triamcinolone Acetonide", "76-25-5", "IP/BP/USP/EP", "C24H31FO6", "434.5"],
    // From the second list.
    ["Betamethasone Butyrate Propionate", "5534-02-1", "", "C29H39FO7", "518.6"],
    ["Ciclesonide", "126544-47-6", "", "C32H44O7", "540.7"],
    ["Dexamethasone Dipropionate", "55541-30-5", "", "C28H37FO7", "504.6"],
    ["Dexamethasone Valerate", "33755-46-3", "", "C27H37FO6", "476.6"],
    ["Eplerenone", "107724-20-9", "", "C24H30O6", "414.5"],
    ["Flumethasone", "2135-17-3", "", "C22H28F2O5", "410.5"],
    ["Flumethasone Acid", "28416-82-2", "", "C21H26F2O5", "396.4"],
    ["Hydrocortisone Sodium Succinate", "125-04-2", "", "C25H33NaO8", "484.5"],
    ["Methylprednisolone Sodium Succinate", "2375-03-3", "", "C26H33NaO8", "496.5"],
    ["Prednisolone", "50-24-8", "", "C21H28O5", "360.4"],
    ["Prednisone", "53-03-2", "", "C21H26O5", "358.4"],
    ["Prednisolone Sodium Succinate", "2920-86-7", "", "C25H31NaO8", "482.5", "1715-33-9"],
    ["Triamcinolone Acetonide Acetate", "3870-07-3", "", "C26H33FO7", "476.5"],
  ],
  hormones: [
    ["Algestone Acetophenide", "24356-94-3", "", "C29H36O4", "448.6"],
    ["Brexanolone", "516-54-1", "", "C21H34O2", "318.5"],
    ["Cyproterone Acetate", "427-51-0", "", "C24H29ClO4", "416.9"],
    ["Clascoterone", "19608-29-8", "", "C24H34O5", "402.5"],
    ["Dydrogesterone", "152-62-5", "", "C21H28O2", "312.4"],
    ["Dienogest", "65928-58-7", "", "C20H25NO2", "311.4"],
    ["Dihydrotestosterone", "521-18-6", "", "C19H30O2", "290.4"],
    ["Estrone", "53-16-7", "", "C18H22O2", "270.4"],
    ["Ethinyl Estradiol", "57-63-6", "", "C20H24O2", "296.4"],
    ["Estradiol", "50-28-2", "", "C18H24O2", "272.4"],
    ["Estradiol Hemihydrate", "35380-71-3", "", "C36H50O5", "562.8"],
    ["Estradiol Benzoate", "50-50-0", "", "C25H28O3", "376.5"],
    ["Estradiol Cypionate", "313-06-4", "", "C26H36O3", "396.6"],
    ["Estradiol Enantate", "4956-37-0", "", "C25H36O3", "384.6"],
    ["Estradiol Valerate", "979-32-8", "", "C23H32O3", "356.5"],
    ["Estriol", "50-27-1", "", "C18H24O3", "288.4"],
    ["Gestonorone Acetate", "31981-44-9", "", "C22H30O4", "358.5"],
    ["Hydroxyprogesterone Caproate", "630-56-8", "", "C27H40O4", "428.6"],
    ["Levonorgestrel", "797-63-7", "", "C21H28O2", "312.4"],
    ["Medroxyprogesterone Acetate", "71-58-9", "", "C24H34O4", "386.5"],
    ["Megestrol Acetate", "595-33-5", "", "C24H32O4", "384.5"],
    ["Mifepristone", "84371-65-3", "", "C29H35NO2", "429.6"],
    ["Norethisterone", "68-22-4", "", "C20H26O2", "298.4"],
    ["Norethisterone Acetate", "51-98-9", "", "C22H28O3", "340.5"],
    ["Norethisterone Enanthate", "3836-23-5", "", "C27H38O3", "410.6"],
    ["Nandrolone", "434-22-0", "", "C18H26O2", "274.4"],
    ["Nandrolone Decanoate", "360-70-3", "", "C28H44O3", "428.6"],
    ["Nandrolone Phenyl Propionate", "62-90-8", "", "C27H34O3", "406.6"],
    ["Onapristone", "96346-61-1", "", "C29H39NO3", "449.6"],
    ["Progesterone", "57-83-0", "", "C21H30O2", "314.5"],
    ["Testosterone", "58-22-0", "", "C19H28O2", "288.4"],
    ["Testosterone Propionate", "57-85-2", "", "C22H32O3", "344.5"],
    ["Testosterone Cypionate", "58-20-8", "", "C27H40O3", "412.6"],
    ["Testosterone Enanthate", "315-37-7", "", "C26H40O3", "400.6"],
    ["Testosterone Undecanoate", "5949-44-0", "", "C30H48O3", "456.7"],
    ["Testosterone Decanoate", "5721-91-5", "", "C29H46O3", "442.7"],
    ["Testosterone Tridecanoate", "488836-58-4", "", "C32H52O3", "484.8"],
    ["Oxandrolone", "53-39-4", "", "C19H30O3", "306.4"],
    ["Methenolone Enanthate", "303-42-4", "", "C27H42O3", "414.6"],
    ["Tibolone", "5630-53-5", "", "C21H28O2", "312.4"],
  ],
  vitamins: [
    ["Methylcobalamin", "13422-55-4", "IP/JP/USP", "C63H91CoN13O14P", "1344.4"],
    ["Hydroxocobalamin", "13422-51-0", "IP/USP", "C62H89CoN13O15P", "1346.4"],
    ["Hydroxocobalamin Acetate", "22465-48-1", "BP/EP", "C64H91CoN13O16P", "1388.4"],
    ["Hydroxocobalamin Chloride", "58288-50-9", "BP/EP", "C62H90ClCoN13O15P", "1382.8"],
    ["Hydroxocobalamin Sulfate", "167223-03-02", "BP/EP", "C62H91CoN13O19PS", "1444.4", "167223-03-2"],
    // From the second list.
    ["Cyanocobalamin", "68-19-9", "", "C63H88CoN14O14P", "1355.4"],
    ["Folic Acid", "59-30-3", "", "C19H19N7O6", "441.4"],
    ["Vitamin B2 80%", "83-88-5", "", "C17H20N4O6", "376.4"],
    ["Vitamin A Acetate 500,000 IU/g WS (Feed Grade)", "127-47-9", "", "C22H32O2", "328.5"],
    ["Vitamin A Palmitate 1.7 MIU Oil (Feed Grade)", "79-81-2", "", "C36H60O2", "524.9"],
    ["Vitamin B1 HCl (Thiamine HCl)", "67-03-8", "", "C12H18Cl2N4OS", "337.3"],
    ["Vitamin B1 Mono (Thiamine Mononitrate)", "532-43-4", "", "C12H17N5O4S", "327.4"],
    ["Vitamin B12 1% (Feed Grade)", "68-19-9", "", "C63H88CoN14O14P", "1355.4"],
    ["Vitamin B12 1% (Food Grade)", "68-19-9", "", "C63H88CoN14O14P", "1355.4"],
    ["Vitamin B2 (Riboflavin) 98%", "83-88-5", "", "C17H20N4O6", "376.4"],
    ["Vitamin B6 HCl (Pyridoxine HCl)", "58-56-0", "", "C8H12ClNO3", "205.6"],
    ["Vitamin C", "50-81-7", "", "C6H8O6", "176.1"],
    ["Vitamin D3", "67-97-0", "", "C27H44O", "384.6"],
    ["Vitamin D3 1 MIU Oil (Feed Grade)", "67-97-0", "", "C27H44O", "384.6"],
    ["Vitamin D3 5 MIU Oil (Feed Grade)", "67-97-0", "", "C27H44O", "384.6"],
    ["Vitamin E", "59-02-9", "", "C29H50O2", "430.7"],
  ],
  "other-active-ingredients": [
    ["Spironolactone", "52-01-7", "", "C24H32O4S", "416.6"],
    ["Acarbose", "56180-94-0", "", "C25H43NO18", "645.6"],
    ["Ivermectin", "70288-86-7", "", "", ""],
    ["Fulvestrant", "129453-61-8", "", "C32H47F5O3S", "606.8"],
    ["Abiraterone Acetate", "154229-18-2", "", "C26H33NO2", "391.5"],
    ["Alpha Lipoic Acid", "1077-28-7", "", "C8H14O2S2", "206.3"],
    ["Vildagliptin", "274901-16-5", "", "C17H25N3O2", "303.4"],
    ["Nitrofurantoin", "67-20-9", "", "C8H6N4O5", "238.2"],
    ["Sitagliptin Phosphate Monohydrate", "654671-77-9", "", "C16H20F6N5O6P", "523.3"],
    ["Ganciclovir", "82410-32-0", "", "C9H13N5O4", "255.2"],
    ["Cycloserine", "68-41-7", "", "C3H6N2O2", "102.1"],
    ["Bacitracin Zinc", "1405-89-6", "", "", ""],
    ["Griseofulvin", "126-07-8", "", "C17H17ClO6", "352.8"],
    ["Polymyxin B Sulfate", "1405-20-5", "", "", ""],
  ],
  "steroids-under-development": [
    ["Desonide", "638-94-8", "USP", "C24H32O6", "416.5"],
    ["Diflucortolone Valerate", "59198-70-8", "BP/EP", "C27H36F2O5", "478.6"],
    ["Difluprednate", "23674-86-4", "IH", "C27H34F2O7", "508.5"],
    ["Finasteride", "98319-26-7", "IP/BP/EP", "C23H36N2O2", "372.5"],
    ["Fludrocortisone Acetate", "514-36-3", "IP/BP/USP/EP", "C23H31FO6", "422.5"],
    ["Fluticasone Furoate", "397864-44-7", "USP/EP", "C27H29F3O6S", "538.6"],
    ["Fluticasone Propionate", "80474-14-2", "IP/BP/EP", "C25H31F3O5S", "500.6"],
    ["Loteprednol Etabonate", "82034-46-6", "IH", "C24H31ClO7", "466.9"],
    ["Prednisolone Sodium Metasulfobenzoate", "630-67-1", "IH", "C28H31NaO9S", "566.6"],
    ["Methylprednisolone Aceponate", "86401-95-8", "IH", "C27H36O7", "472.6"],
  ],
} satisfies Record<string, Line[]>;

/** The groups, in the order of the website and the catalogue. `decides` is general chemistry, not a statement about one product. */
export const families = {
  steroids: {
    name: "Steroids Products",
    short: "Steroids",
    status: "Current range",
    text: "Mostly corticosteroids, which calm inflammation and allergy. All are built on the same four rings.",
    heading: "What decides the quality",
    decides: [
      ["Related substances", "Steroids differ by a single atom or bond. Close relatives are the hardest impurities to separate, so the laboratory looks for them by name."],
      ["Crystal form", "The same molecule can stack in more than one way, and the way it stacks decides how it dissolves."],
      ["Particle size", "Most of these substances barely dissolve in water. How fine the powder is decides how evenly it spreads through a cream, a tablet or an inhaler."],
      ["Residual solvents", "Drying has to remove the solvent without changing the crystal."],
    ],
  },
  hormones: {
    name: "Hormone Products",
    short: "Hormones",
    status: "Current range",
    text: "Estrogens, progestogens, androgens and their close relatives. Some are controlled substances in certain countries, so an order may need a permit.",
    heading: "What decides the quality",
    decides: [
      ["Containment", "Some of these substances act in microgram doses. The powder has to stay inside closed equipment, for the people at work and for every other product."],
      ["The ester", "A long ester such as undecanoate makes an injected hormone act for longer. So the ester needs the same proof of identity as the hormone itself."],
      ["Related substances", "Hormones differ from each other by a single bond or group, and so do their impurities. The test method has to tell them apart."],
      ["Particle size", "A tablet may hold less than a milligram. Only a fine, even powder gives every tablet the same dose."],
    ],
  },
  vitamins: {
    name: "Vitamins Products",
    short: "Vitamins",
    status: "Current range",
    text: "Vitamin B12 in its several forms, folic acid, and vitamins A, B1, B2, B6, C, D3 and E.",
    heading: "What decides the quality",
    decides: [
      ["Light and air", "Vitamin B12, riboflavin and vitamin A break down in daylight. Vitamins A, C, D3 and E react with oxygen. The less of both a batch meets on its way to the drum, the better."],
      ["Water", "Crystals of vitamin B12 take up and give off water easily, so their assay is calculated on the dried substance."],
      ["Related cobalamins", "One form of B12 can turn into another. The laboratory measures how much of each is present."],
      ["Even strength", "A product of 1 percent holds a little vitamin in a lot of carrier. Every scoop has to hold the same share."],
    ],
  },
  "other-active-ingredients": {
    name: "Other Active Ingredients",
    short: "Other ingredients",
    status: "Current range",
    text: "Ingredients for medicines against infections, diabetes, cancer and heart disease, among others.",
    heading: "What decides the quality",
    decides: [
      ["Separation", "An antibiotic and a cancer medicine must never meet. Each needs clean equipment, and a record that proves it was clean."],
      ["Strength", "Bacitracin and polymyxin B are mixtures made by bacteria. Their strength is measured against a standard, not by weight alone."],
      ["Crystal water", "Sitagliptin phosphate carries one molecule of water in its crystal. Drying has to remove the solvent and leave that water in place."],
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

/** Group by group, and by name within a group. */
export const products: Product[] = (Object.entries(lists) as [Family, Line[]][]).flatMap(([family, lines]) =>
  lines
    .map(([name, cas, pharmacopoeia, formula, weight, check]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""), family, name, cas, pharmacopoeia, formula, weight, check }))
    .sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true })),
);

export const findProduct = (id: string) => products.find((product) => product.id === id);
export const inFamily = (family: Family) => products.filter((product) => product.family === family);
/** What a list prints for the pharmacopoeia. The second list has no such column. */
export const gradeOf = ({ pharmacopoeia }: Product) => pharmacopoeia || "On request";
export const meets = ({ pharmacopoeia }: Product, standard: Standard) => pharmacopoeia.split("/").includes(standard);

/** The molecule without its ester, salt or strength: "Betamethasone Valerate" and "Betamethasone" share one, and so do both of "Vitamin B2". */
export const parentOf = ({ name }: Product) => name.match(/^(Vitamin )?\S+/)![0];

/** Every form of vitamin B12 is a deep red powder, and its label shows it. */
export const isB12 = ({ name }: Product) => /cobalamin|B12/.test(name);

/** Spaces and hyphens do not matter, so "378449" finds 378-44-9. A corrected CAS number finds its product as well. */
const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, "");
export const matches = (product: Product, query: string) =>
  plain([product.name, product.cas, product.check, isB12(product) && "vitamin B12"].filter(Boolean).join("|")).includes(plain(query));
