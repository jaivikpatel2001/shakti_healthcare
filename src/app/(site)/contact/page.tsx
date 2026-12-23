import { EmailForm } from "@/components/ui/EmailForm";
import { Field, Message } from "@/components/ui/Field";
import { PageHead } from "@/components/ui/PageHead";
import { site, whatsappUrl } from "@/config/site";
import { contact } from "@/content/contact";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

export const metadata = pageMeta(contact.title, contact.lead, "/contact");

const link = "link inline-block py-1 hover:text-action";

export default function Contact() {
  if (!isPageEnabled("/contact")) return <ComingSoon name="contact" />;
  const details = [
    { name: "Email", value: <a href={`mailto:${site.email}`} className={link}>{site.email}</a> },
    { name: "Telephone", value: <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a> },
    { name: "WhatsApp", value: <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>Start a chat</a> },
    { name: "Plant and office", value: site.address },
    { name: "Office hours", value: contact.hours },
  ];

  return (
    <>
      <PageHead title={contact.title} lead={contact.lead} photo={photos.pipes} />
      <div className="section wrap grid items-start gap-x-16 gap-y-14 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <h2 className="sr-only">Send an enquiry</h2>
          <EmailForm subject="Enquiry" button="Prepare email">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="font-semibold">What is it about?</span>
                <select name="Subject" data-from="about" className="field">
                  {Object.entries(contact.topics).map(([key, label]) => (
                    <option key={key} data-key={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <Field label="Material or CAS number" data-from="product" className="sm:col-span-2" />
              <Field label="Specification" placeholder="Pharmacopoeia, or your own limits" />
              <Field label="Amount" placeholder="For a trial, and later" />
              <Field label="Your name" autoComplete="name" required />
              <Field label="Company" autoComplete="organization" required />
              <Message label="Message" className="sm:col-span-2" />
            </div>
          </EmailForm>
        </section>
        <section className="lg:col-span-5">
          <h2 className="title">Or reach us directly</h2>
          <dl className="mt-6">
            {details.map(({ name, value }) => (
              <div key={name} className="border-t border-steel py-4">
                <dt className="small text-muted">{name}</dt>
                <dd className="text-lg font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
