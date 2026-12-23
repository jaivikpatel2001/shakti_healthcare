import { sample } from "@/lib/sample";

export const facts = [
  ["Legal name", sample("Shakti Healthcare Private Limited")],
  ["Founded", sample("2009")],
  ["Plant", sample("Sample Industrial Estate, Ahmedabad, Gujarat, India")],
  ["People", sample("180")],
  ["Company registration", sample("U00000GJ2009PTC000000")],
] as const;

export const principles = [
  { title: "One business", text: "We manufacture pharmaceutical raw materials, and that is all we do. The plant, the laboratory and the people are there for our own batches." },
  { title: "Our name on the label", text: "The drum shows who made it. When you have a question about a batch, you ask the people who made that batch." },
  { title: "The record is the product", text: "A powder without its batch record is only a powder. We treat both with the same care." },
  { title: "Bad news first", text: "If a batch is late or a result is wrong, you hear it from us, early, with what we are doing about it." },
] as const;

export const leaders = [
  { role: "Managing director", name: sample("Arvind Shah"), text: "Direction, investment and the final word on safety." },
  { role: "Head of manufacturing", name: sample("Meera Joshi"), text: "Production, engineering and the people on every shift." },
  { role: "Head of quality", name: sample("Rohan Desai"), text: "The quality unit, which is independent of production." },
  { role: "Head of development", name: sample("Kavita Nair"), text: "Routes, scale-up and process improvement." },
] as const;

export const teams = [
  { name: "Production", text: "Operators and supervisors who run reactors, centrifuges, dryers and packing." },
  { name: "Quality", text: "Analysts, microbiologists, document reviewers and auditors." },
  { name: "Engineering", text: "Mechanical, electrical, instrument and utility teams who keep the plant running." },
  { name: "Development", text: "Organic chemists, analytical scientists and process engineers." },
  { name: "Safety and environment", text: "Safety officers and effluent treatment operators." },
] as const;

export const openings = [
  { role: sample("Production chemist"), team: "Production", place: sample("Plant, rotating shifts"), text: "Runs reactions and crystallisations, keeps the batch record and trains new operators." },
  { role: sample("Quality control analyst"), team: "Quality", place: sample("Laboratory, day shift"), text: "Tests raw materials and finished batches by chromatography and wet chemistry, and reports what the instruments say." },
  { role: sample("Instrument technician"), team: "Engineering", place: sample("Plant, day shift with call-out"), text: "Calibrates and repairs the gauges, valves and controls that a batch depends on." },
  { role: sample("Process development scientist"), team: "Development", place: sample("Laboratory and pilot area"), text: "Takes a route from the bench to the first plant batches, and writes the limits down on the way." },
] as const;

export const hiring = [
  { title: "Write to us", text: "Name the job, or the team you have in mind, and attach what you have done so far." },
  { title: "Talk to the team", text: "The person you would work for calls you. You can ask about shifts, pay and the plant." },
  { title: "Walk the floor", text: "You see the place where you would work before you decide, and meet the people on the shift." },
] as const;
