import { made, standIn } from "./photo";

export const careers = {
  title: "Work that has to be right.",
  lead: "We make, test and move the materials that other companies build medicines from.",
  image: standIn("1669101283985-ab2b293923df", "Two colleagues in protective clothing reading from a tablet together"),
  detail: made("manufacturing/home-manufacturing-testing", "Gloved hand placing a glass vial in a round sample tray"),
};

export const teams = {
  title: "Where you could work",
  items: [
    { name: "Production", text: "Run the vessels, dryers and mills. You follow a written process and record what really happened." },
    { name: "Quality", text: "Sample, test and review. You need patience, and the nerve to say no to a batch." },
    { name: "Research", text: "Find a route, build a method and carry both to the plant." },
    { name: "Engineering", text: "Keep water, steam, air and machines steady, day and night." },
    { name: "Supply", text: "Buy, plan and ship, so that customers receive what they ordered on the day they expect it." },
  ],
};

/** Real vacancies only. Example: { title: "Quality control chemist", place: "Town", text: "One line about the job." } */
export const openings: { title: string; place: string; text: string }[] = [];

export const hiring = {
  title: "Current openings",
  empty: "No openings are listed at the moment. If your experience fits one of these teams, send us your CV and say which one.",
  note: "[Openings, benefits and training to confirm]",
};
