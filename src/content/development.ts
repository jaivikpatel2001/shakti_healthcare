import { sample } from "@/lib/sample";

export const path = [
  { title: "Choose the route", place: "Desk and bench", text: "We compare ways to make the molecule on steps, solvents, hazards, waste and patents before anyone weighs a gram.", result: "A route worth testing" },
  { title: "Understand the reaction", place: "Laboratory", text: "Small experiments find where the process fails: too hot, too slow, too wet. Those edges become the limits in the batch record.", result: "Limits for every critical step" },
  { title: "Measure the hazard", place: "Laboratory", text: "Heat release and gas are measured before the volume grows, because a large vessel cannot be cooled as fast as a flask.", result: "A safe operating range" },
  { title: "Run the pilot", place: "Pilot scale", text: "The first batches in plant-type equipment test stirring, filtration and drying, which behave differently at size.", result: "Samples you can evaluate" },
  { title: "Transfer to the plant", place: "Production", text: "Development hands over in writing and stays on the floor for the first batches. The process is validated before routine production.", result: "A validated process" },
] as const;

export const improvement = [
  { title: "Purity", text: "Find where an impurity forms and stop it there, instead of washing it out later." },
  { title: "Yield", text: "Follow the material that is lost at each step, and start with the largest loss." },
  { title: "Solvent", text: "Use fewer solvents, use less of them, and recover what is left." },
  { title: "Cycle time", text: "Shorten waiting between steps without shortening a step that needs its time." },
] as const;

export const questions = [
  "The material, and its CAS number if there is one",
  "The specification, or the limits that matter to you",
  "The impurity or particle size you struggle with today",
  "The amount for a trial, and the amount you expect later",
  "The countries where the medicine will be registered",
] as const;

export const laboratory = [
  ["Development laboratory", sample("450 m², next to the plant")],
  ["Pilot equipment", sample("Glass-lined and steel vessels, 50 to 500 litres")],
  ["Scientists", sample("22, in chemistry, analysis and process engineering")],
] as const;
