/** The seven steps that turn released raw materials into a drum of powder. True for this kind of plant in general; it is not a drawing of one plant. */
export const steps = [
  {
    id: "charge",
    name: "Charge",
    does: "Released raw materials are weighed, checked by a second person and charged to the vessel.",
    goesIn: "Released raw materials",
    comesOut: "A weighed charge",
    checked: "Identity, status label, weight",
    detail:
      "Nothing enters a vessel without an approved label. Operators weigh each material against the batch record, a second person witnesses the critical weights, and both sign. Charging order matters as much as quantity, because some reactions run away if a material goes in too early.",
    controls: ["Material name, batch number and release status", "Weight against the batch record", "Order and rate of addition", "Line clearance and vessel cleaning status"],
  },
  {
    id: "react",
    name: "React",
    does: "The materials react at a set temperature, pressure and stirring speed until a laboratory test shows the reaction is complete.",
    goesIn: "Weighed charge and solvent",
    comesOut: "Crude product in solution",
    checked: "Temperature, time, conversion",
    detail:
      "This is where one molecule becomes another. The jacket around the vessel adds or removes heat, the agitator keeps the mixture even, and samples go to the laboratory while the reaction runs. The batch moves on when the result says so, not when the clock does.",
    controls: ["Temperature and pressure through the whole reaction", "Stirring speed", "Conversion, measured on in-process samples", "Hold times between steps"],
  },
  {
    id: "crystallise",
    name: "Crystallise",
    does: "Cooling, or a second solvent, brings the product out of solution as crystals. This step decides purity and crystal form.",
    goesIn: "Clear solution",
    comesOut: "Crystals in liquid",
    checked: "Cooling rate, seeding, crystal form",
    detail:
      "A crystal grows by adding molecules of its own kind and leaving most impurities behind in the liquid. Cool too fast and it traps them. The cooling curve and the moment of seeding also set the size of the crystals, which decides how every later step behaves.",
    controls: ["Clear solution before cooling starts", "Cooling curve and seeding point", "Crystal form where the material has more than one", "Stirring that suspends crystals without breaking them"],
  },
  {
    id: "separate",
    name: "Separate",
    does: "A centrifuge or filter takes the crystals out of the liquid, and fresh solvent washes them.",
    goesIn: "Crystals in liquid",
    comesOut: "Washed, wet crystals",
    checked: "Wash volume, remaining impurities",
    detail:
      "The liquid carries the impurities, so it has to leave the crystals completely. The cake is spun or pressed dry, then washed with clean solvent. The liquid that comes off is collected for solvent recovery or treatment.",
    controls: ["Cake thickness and spin or filtration time", "Volume and quality of the wash", "Impurities in the washed cake", "Where the separated liquid goes next"],
  },
  {
    id: "dry",
    name: "Dry",
    does: "Gentle heat under vacuum drives off the remaining solvent without harming the product.",
    goesIn: "Washed, wet crystals",
    comesOut: "Dry powder",
    checked: "Loss on drying, residual solvents",
    detail:
      "Under vacuum a solvent boils at a lower temperature, so the powder dries without being cooked. The dryer turns slowly to keep the powder moving. Drying ends on a test result for moisture and residual solvent.",
    controls: ["Vacuum and jacket temperature", "Loss on drying at the end point", "Residual solvents against the specification", "Crystal form after drying"],
  },
  {
    id: "mill",
    name: "Mill and sieve",
    does: "The powder is brought to its particle size, then screened to catch lumps and foreign matter.",
    goesIn: "Dry powder",
    comesOut: "Powder of a set particle size",
    checked: "Particle size, sieve condition",
    detail:
      "Particle size decides how a powder flows, mixes and dissolves in the customer's own process. The mill sets the size and the sieve proves it. Screens are inspected before and after every batch, because a torn screen is the one thing the powder must never carry with it.",
    controls: ["Mill speed and screen size", "Particle size distribution", "Screen inspection before and after", "Metal detection where the process needs it"],
  },
  {
    id: "pack",
    name: "Pack",
    does: "Powder is filled into lined drums in a clean area, labelled, and held in quarantine until quality releases the batch.",
    goesIn: "Finished powder",
    comesOut: "Labelled drums in quarantine",
    checked: "Net weight, label count, seal",
    detail:
      "The powder is most exposed here, so this is the cleanest room on the line. Drums are lined, filled, weighed, sealed and labelled. Every printed label is counted out and counted back. Then the batch waits: packing is finished, but only the quality unit can release it.",
    controls: ["Room condition and pressure before opening the product", "Net weight of every drum", "Printed labels issued, used and destroyed", "Seal numbers and the quarantine label"],
  },
] as const;

export type Step = (typeof steps)[number];
