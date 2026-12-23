import { standIn } from "./photo";

export const research = {
  title: "From a flask to a vessel.",
  lead: "A process that works on the bench still has to work a thousand times larger. That is what our research team does.",
  image: standIn("1579170714070-e6f684b3d00c", "Blue-white crystals spreading across a dark surface"),
};

export const scale = {
  title: "Why scale is hard",
  text: "Many reactions give off heat, and the heat leaves through the vessel wall. A bigger vessel has less wall for each litre inside it.",
  label: "Vessel size",
  note: "Drawn to scale. Worked out for vessels of the same shape, where wall area grows more slowly than volume.",
};

export const work = [
  {
    name: "Process development",
    text: "We look for a route that is safe, repeatable and economical, then find the limits it can run within.",
    image: standIn("1628402275242-26ae09f7c213", "Conical glass flask of clear liquid, seen from below"),
  },
  {
    name: "Analytical development",
    text: "Before a material can be controlled it has to be measured. We build and check the methods that prove identity, purity and strength.",
    image: standIn("1732690233982-1d4567384ea1", "Gloved hand loading a sample into a laboratory instrument"),
  },
];

export const project = {
  title: "How a project runs",
  steps: [
    { name: "Brief", text: "You tell us the molecule, the specification, the quantity and the date." },
    { name: "Feasibility", text: "We check the chemistry, the patents, the safety data and the raw materials." },
    { name: "Laboratory", text: "We make small samples and develop the test methods. You test them in your own process." },
    { name: "Pilot", text: "A larger batch shows what changes with scale." },
    { name: "Transfer", text: "The process moves to the plant with its limits, methods and records." },
  ],
  note: "[R&D team, equipment and past projects to confirm]",
};
