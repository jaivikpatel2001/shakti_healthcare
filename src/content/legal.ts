import { environment } from "@/config/environment";

export type Legal = { title: string; lead: string; note: string; sections: { title: string; body: string[] }[] };

/** Describes what this website does today, and follows the analytics setting. Update it if a form service is ever added. */
export const privacy: Legal = {
  title: "Privacy policy",
  lead: "What this website knows about you, which is very little.",
  note: "[Draft for legal review. Legal entity, data contact, applicable law and date to confirm]",
  sections: [
    { title: "What this website collects", body: environment.analytics
        ? [
            "The website has no accounts and no advertising.",
            "If you allow it, Google Analytics counts which pages are read and which contact links are used. It sets cookies and sends this to Google, never your name, email address or message. If you say no, it does not load. You can change your answer with \"Analytics choice\" at the bottom of every page.",
          ]
        : ["The website has no accounts, no advertising and no visitor tracking. It sets no cookies."] },
    { title: "What stays in your browser", body: ["Your browser remembers your choice of theme, pointer, welcome message and analytics. It also keeps the pages you opened, so they still work without a connection. All of this is stored on your device and is not sent to us. You can remove it by clearing the data for this website."] },
    {
      title: "When you contact us",
      body: [
        "The forms on this website prepare an email in your own email program. Nothing is sent until you send it, and the website keeps no copy.",
        "Once you write to us, we use your details to answer you and to supply what you ask for. [How long enquiries are kept, and who can see them, to confirm]",
      ],
    },
    { title: "WhatsApp and other links", body: ["The WhatsApp button opens WhatsApp, which has its own privacy policy. The same applies to any other website we link to."] },
    { title: "Hosting", body: ["The company that hosts this website may record technical details such as your IP address, to keep the service secure. [Hosting provider and storage period to confirm]"] },
    { title: "Your choices", body: ["You can ask what we hold about you, ask us to correct it or ask us to delete it. [Contact for privacy requests to confirm]"] },
  ],
};

export const terms: Legal = {
  title: "Terms and conditions",
  lead: "The rules for using this website. Orders have their own terms.",
  note: "[Draft for legal review. Legal entity, applicable law and date to confirm]",
  sections: [
    { title: "Information, not an offer", body: ["Product pages describe materials in general terms. They are not an offer to sell. A quotation, specification or contract that we send you takes priority over anything written here."] },
    { title: "Not medical advice", body: ["We supply materials to manufacturers. Nothing on this website is advice about treatment, dosage or the use of a medicine."] },
    { title: "Your own checks", body: ["The buyer decides whether a material is suitable for a product and a market. Rules, patents and permitted uses differ between countries."] },
    { title: "Text, images and logo", body: ["Please ask before you reuse the content of this website. The company name and logo may not be used to suggest a partnership that does not exist."] },
    { title: "Links", body: ["Links to other websites are there to help you. We do not control what those websites say."] },
    { title: "Liability and law", body: ["[Limits of liability, applicable law and courts to confirm]"] },
  ],
};
