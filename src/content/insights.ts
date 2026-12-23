import { stillOf } from "@/components/scope/materials";

/** Articles written for this site from general science. They describe the field, not the company's own results. */
export type Article = { id: string; title: string; lead: string; picture: string; minutes: number; published: string; sections: { title: string; body: string[] }[] };

export const articles: Article[] = [
  {
    id: "same-molecule-two-crystals",
    title: "The same molecule, two different crystals",
    lead: "Two powders can have the same name, the same formula and the same purity, and still dissolve at different speeds.",
    picture: stillOf("salicylic-acid"),
    minutes: 3,
    published: "2026-12-23",
    sections: [
      { title: "Molecules can stack in more than one way", body: ["A crystal is a pattern that repeats. Many active ingredients can form more than one such pattern, and each one is called a crystal form. The molecule does not change. The distance between molecules does, and with it the energy needed to pull one away.", "The form that holds together best usually dissolves slowest. In a tablet, that can mean a medicine that reaches the blood too late."] },
      { title: "The day a form changed", body: ["The best-known case is ritonavir, a medicine against HIV. In 1998, two years after its launch, a second crystal form appeared that nobody had seen before. It dissolved much less well, and capsules began to fail their dissolution test. They had to be withdrawn and the product had to be developed again.", "Nothing had gone wrong with the chemistry. The molecule had simply found a more comfortable way to stack."] },
      { title: "Shape matters as well as form", body: ["Within one form, crystals can still grow as needles, plates or blocks. Needles tangle, trap liquid in the filter and flow badly. Blocks filter fast, wash clean and run evenly into a tablet press.", "Shape is decided in the crystalliser: by the solvent, the cooling curve, the moment of seeding and the stirring. That is why this step gets more attention than any other in a plant like ours."] },
      { title: "How to be sure", body: ["X-ray powder diffraction shows the form, because every pattern of stacking sends X-rays back at its own set of angles. Thermal analysis shows where a form melts or changes. A microscope shows the shape in seconds.", "When you evaluate a new source for a material, ask which form is made, how it is checked, and whether drying or milling can change it."] },
    ],
  },
  {
    id: "what-crossed-filters-show",
    title: "What crossed filters show in a white powder",
    lead: "Place a white powder between two polarising filters and it lights up in colour. Nothing has been dyed.",
    picture: "/images/scope/crossed.webp",
    minutes: 3,
    published: "2026-12-23",
    sections: [
      { title: "Two filters that block each other", body: ["Light vibrates in every direction at once. A polarising filter lets only one of them through. Put a second filter behind it, turned by a quarter, and nothing gets past: the view is black.", "Now place a crystal between the two."] },
      { title: "One ray becomes two", body: ["In most crystals, light runs faster along one direction than along another. A ray that enters is split into two, and one leaves slightly behind the other. When the second filter brings them together again, some colours cancel and others remain.", "Which ones remain depends on three things: how thick the crystal is, how different its two speeds are, and which way it lies. The French geologist Auguste Michel-Lévy put these colours on a chart in 1888, and microscopists still use it."] },
      { title: "What an analyst reads from it", body: ["Turn a crystal under the filters and it goes dark four times in a full turn. If all of it goes dark at the same moment, it is one crystal. If parts of it blink separately, several have grown together.", "Glass and other shapeless solids stay dark at every angle. So do crystals with the symmetry of a cube, such as sodium chloride. A powder that should glow and does not has lost its crystal structure, perhaps in the mill."] },
      { title: "The pictures on this site", body: ["The coloured crystals on our homepage are drawn live in your browser. Their colours are calculated from thickness and angle in the same way, not picked by a designer. They explain the method. They are not photographs of a batch."] },
    ],
  },
  {
    id: "why-a-reactor-cools-slowly",
    title: "Why a plant reactor cannot cool like a flask",
    lead: "A reaction that is calm in a one-litre flask can boil in a five-thousand-litre vessel, with the same recipe and the same chemist.",
    picture: "/images/scope/step-react.webp",
    minutes: 3,
    published: "2026-12-23",
    sections: [
      { title: "Volume runs ahead of the wall", body: ["Make a vessel 5,000 times larger and keep its shape. It becomes about 17 times taller and 17 times wider. Its wall grows by 17 times 17, which is about 290. Its contents grow by 5,000.", "Heat is made in the volume and leaves through the wall. So each litre now has about 17 times less wall to cool it."] },
      { title: "Why that is dangerous", body: ["Most reactions speed up when they get warmer, often by about double for every ten degrees. A faster reaction makes more heat, which makes it faster still. Cooling grows only in step with the temperature difference. Past a certain point it can no longer catch up.", "Chemists call this a runaway. The way to prevent it is to know the numbers before the vessel is full."] },
      { title: "What is measured first", body: ["A reaction calorimeter is a small, well-insulated reactor that records how much heat a reaction gives off, and when. From that, engineers work out how hot the mixture would get if the cooling failed at the worst moment, and whether anything in it would start to decompose at that temperature.", "The answer decides whether the process may run at all, and at what size."] },
      { title: "How a recipe is changed for the plant", body: ["The usual answer is to add one of the materials slowly. The reaction then runs only as fast as it is fed, and stopping the feed stops the heat. A different solvent, a smaller charge or a lower temperature can help as well.", "None of this makes the chemistry new. It makes it fit the wall around it."] },
    ],
  },
];

export const findArticle = (id: string) => articles.find((article) => article.id === id);
