import { made, type Photo } from "./photo";

export type Article = {
  id: string;
  title: string;
  text: string;
  image: Photo;
  intro: string;
  sections: { title: string; body: string[]; list?: string[] }[];
  sources?: { name: string; href: string }[];
};

export const insights = {
  title: "Insights for buyers",
  lead: "Short, practical reading for people who buy and approve pharmaceutical materials.",
  note: "[Draft articles for technical review. Author and date to confirm]",
};

/** Regulatory statements were checked against the listed sources on 22 December 2026. */
export const articles: Article[] = [
  {
    id: "certificate-of-analysis",
    title: "What to read first on a certificate of analysis",
    text: "The lines that tell you whether a batch fits your specification.",
    image: made("insights/home-insight-01", "Blank sheets of paper held by a steel clip, beside a steel ruler"),
    intro: "A certificate of analysis is usually one page, and most of it is a table of numbers. These five checks take a few minutes and catch most problems.",
    sections: [
      {
        title: "Match the certificate to the drum",
        body: [
          "Start at the top. ICH Q7, the international guide to good manufacturing practice for active ingredients, says a certificate should give the name of the material, its grade where that applies, the batch number and the date of release. It should also show the expiry date, if there is one. A retest date can be on the label, the certificate or both.",
          "Compare the batch number with the label on the drum. If the two do not match, the rest of the page is about a different batch.",
        ],
      },
      {
        title: "Read each result beside its limit",
        body: [
          "The certificate should list every test, the limit for it and the result. Where a test produces a number, look for that number. The word \"complies\" tells you that a batch passed. It does not tell you how close it came to failing.",
          "Then compare the limits with your own specification. A batch can pass the supplier's limits and still miss yours.",
        ],
      },
      {
        title: "Look for what is not there",
        body: ["Put your specification next to the certificate and tick off each test. Three are often missing because they depend on the customer:"],
        list: ["Particle size", "Bulk density", "Limits for a particular impurity"],
      },
      {
        title: "Check who made it and who tested it",
        body: [
          "The certificate should be dated and signed by the quality unit, and show the name, address and telephone number of the original manufacturer.",
          "If you buy from an agent or a repacker, a new certificate should name the laboratory that did the testing, refer to the original manufacturer and batch certificate, and have a copy of that certificate attached.",
        ],
      },
      {
        title: "Then test it yourself",
        body: ["A certificate describes the supplier's sample. Your own identity test, on material from the drums you received, tells you what arrived. Repeat the full set of tests from time to time and compare the results."],
      },
    ],
    sources: [{ name: "ICH Q7, section 11.4, Certificates of Analysis", href: "https://database.ich.org/sites/default/files/Q7%20Guideline.pdf" }],
  },
  {
    id: "drug-master-files",
    title: "Drug master files, explained for procurement teams",
    text: "What a DMF covers, who can read it and when you need one.",
    image: made("insights/home-insight-02", "Row of navy archive boxes on a steel shelf, with one pulled forward"),
    intro: "Suppliers often mention a drug master file as if it were a certificate. It is something else. This is how the system works in the United States.",
    sections: [
      {
        title: "A private file between a supplier and the regulator",
        body: [
          "A drug master file, or DMF, holds confidential details about how a material is made, processed, packed or stored. The supplier sends it to the US Food and Drug Administration (FDA). No law or regulation requires one.",
          "It exists so that a medicine maker can rely on information the supplier does not want to share.",
        ],
      },
      {
        title: "Four types cover most purchases",
        body: ["The number tells you what kind of material the file is about."],
        list: [
          "Type II: active ingredients, their intermediates and the materials used to make them, or finished products",
          "Type III: packaging materials",
          "Type IV: excipients, colourants, flavours and the materials used to make them",
          "Type V: other reference information the FDA has agreed to accept",
        ],
      },
      {
        title: "You get a letter, not the file",
        body: ["The supplier writes a letter that allows the FDA to refer to the file when it reviews your application. You receive the letter. The contents of the file stay between the supplier and the FDA."],
      },
      {
        title: "A DMF number is not an approval",
        body: [
          "The FDA neither approves nor disapproves a DMF. It reviews the technical contents together with an application that refers to them.",
          "The FDA publishes a list of DMFs marked active or inactive. That tells you the state of the file. It says nothing about the quality of the material.",
        ],
      },
      {
        title: "What to ask a supplier",
        body: ["Six questions settle most of it:"],
        list: [
          "What is the DMF number, and which type is it?",
          "Is the file active?",
          "Has it been reviewed with an application before?",
          "When was it last updated?",
          "Will you give us a letter of authorisation?",
          "How much notice will you give before a change?",
        ],
      },
      { title: "Other markets", body: ["Other countries have their own systems, including the certificate of suitability, or CEP, in Europe. Start with the countries you will file in, then ask what each one needs."] },
    ],
    sources: [
      { name: "FDA, Drug Master Files", href: "https://www.fda.gov/drugs/forms-submission-requirements/drug-master-files-dmfs" },
      { name: "FDA, Types of Drug Master Files", href: "https://www.fda.gov/drugs/drug-master-files-dmfs/types-drug-master-files-dmfs" },
      { name: "FDA, List of Drug Master Files", href: "https://www.fda.gov/drugs/drug-master-files-dmfs/list-drug-master-files-dmfs" },
    ],
  },
  {
    id: "excipient-grade",
    title: "Choosing an excipient grade",
    text: "Questions to settle with your supplier before the first trial batch.",
    image: made("insights/home-insight-03", "Three small heaps of white material, from fine powder to coarse granules"),
    intro: "Two powders can share a name, pass the same pharmacopoeia tests and still behave differently in your press. The grade is where the difference is.",
    sections: [
      {
        title: "Start with your process",
        body: ["The same excipient does a different job in each process, so tell the supplier how you will use it."],
        list: [
          "Direct compression needs a powder that flows and binds without help",
          "Wet granulation can use a finer grade, because the granules do the flowing",
          "Capsule filling depends on a steady bulk density",
        ],
      },
      {
        title: "Ask for the spread, not the average",
        body: ["An average particle size hides a lot. Two powders with the same average can have very different amounts of fine dust, and dust changes flow, mixing and tablet weight. Ask for the results at several points across the range."],
      },
      {
        title: "Settle five things before the trial",
        body: ["Agree these in writing, so that the trial tests the grade you will really buy."],
        list: [
          "The exact grade name and the site that makes it",
          "Particle size limits, not only typical values",
          "Bulk density and moisture limits",
          "The origin of the raw material and the statements you need about it",
          "How much notice you will get before a change",
        ],
      },
      {
        title: "Try more than one batch",
        body: ["One good trial shows that a batch works. Ask for samples from three different batches, chosen from across the supplier's usual range. If all three run well, the grade suits your process."],
      },
      {
        title: "Write down what you chose, and why",
        body: ["Put the grade, the manufacturer and the limits that mattered in your specification. The next person to buy the material will then know what cannot change."],
      },
    ],
  },
];

export const findArticle = (id: string) => articles.find((article) => article.id === id);
