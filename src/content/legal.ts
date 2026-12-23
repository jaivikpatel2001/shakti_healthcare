import { sample } from "@/lib/sample";

import { environment } from "@/config/environment";

export type Legal = { title: string; lead: string; note: string; sections: { title: string; body: string[] }[] };

/** Describes what this website does today, and follows the analytics setting. Update it if a form service is ever added. */
export const privacy: Legal = {
  title: "Privacy policy",
  lead: "What this website knows about you, which is very little.",
  note: sample("Shakti Healthcare Private Limited. In force from 1 January 2027."),
  sections: [
    { title: "What this website collects", body: environment.analytics
        ? [
            "The website has no accounts and no advertising.",
            "If you allow it, Google Analytics counts which pages are read and which contact links are used. It sets cookies and sends this to Google, never your name, email address or message. If you say no, it does not load. You can change your answer with \"Analytics choice\" at the bottom of every page.",
          ]
        : ["The website has no accounts, no advertising and no visitor tracking. It sets no cookies."] },
    { title: "What stays in your browser", body: ["Your browser remembers your choice of theme and analytics. It also keeps the pages you opened, so they still work without a connection. All of this is stored on your device and is not sent to us. You can remove it by clearing the data for this website."] },
    {
      title: "When you contact us",
      body: [
        "The forms on this website prepare an email in your own email program. Nothing is sent until you send it, and the website keeps no copy.",
        "Once you write to us, we use your details to answer you and to handle what you ask for. " + sample("We keep enquiries for three years. Only the people who answer them can see them."),
      ],
    },
    { title: "WhatsApp and other links", body: ["The WhatsApp link opens WhatsApp, which has its own privacy policy. The same applies to any other website we link to."] },
    { title: "Hosting", body: ["The company that hosts this website may record technical details such as your IP address, to keep the service secure. " + sample("The website is hosted by Vercel, which keeps these records for up to 30 days.")] },
    { title: "Your choices", body: ["You can ask what we hold about you, ask us to correct it or ask us to delete it. " + sample("Write to the address on the contact page.")] },
  ],
};

export const terms: Legal = {
  title: "Terms of use",
  lead: "The rules for using this website. Orders have their own terms.",
  note: sample("Shakti Healthcare Private Limited. In force from 1 January 2027."),
  sections: [
    { title: "Information, not an offer", body: ["Product pages describe materials in general terms. They are not an offer. A specification or contract that we send you takes priority over anything written here."] },
    { title: "Not medical advice", body: ["We make materials for companies that manufacture medicines. Nothing on this website is advice about treatment, dosage or the use of a medicine."] },
    { title: "Your own checks", body: ["You decide whether a material is suitable for a product and a market. Rules, patents and permitted uses differ between countries."] },
    { title: "Text, images and logo", body: ["Please ask before you reuse the content of this website. The company name and logo may not be used to suggest a partnership that does not exist."] },
    { title: "Links", body: ["Links to other websites are there to help you. We do not control what those websites say."] },
    { title: "Liability and law", body: [sample("We prepare this website with care, but we are not liable for decisions based on it alone. Indian law applies, and the courts of Ahmedabad decide.")] },
  ],
};
