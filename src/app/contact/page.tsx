import { PageHero } from "@/components/common/PageHero";
import { site, whatsappUrl } from "@/config/site";
import { contact } from "@/content/contact";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { ContactForm } from "@/sections/ContactForm";

export const metadata = pageMeta("Contact and quote requests", contact.lead, "/contact");

const link = "link inline-block py-1 hover:text-action";

export default function Contact() {
  if (!isPageEnabled("/contact")) return <ComingSoon name="contact" />;
  const details = [
    { name: "Email", value: <a href={`mailto:${site.email}`} className={link}>{site.email}</a> },
    { name: "Telephone", value: <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a> },
    {
      name: "WhatsApp",
      value: (
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
          Start a chat
        </a>
      ),
    },
    { name: "Address", value: site.address || "[Address to confirm]" },
    { name: "Office hours", value: contact.hours },
  ];

  return (
    <>
      <PageHero title={contact.title} lead={contact.lead} />
      <section data-enquiry className="section wrap grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="sr-only">Send an enquiry</h2>
          <ContactForm />
        </div>
        <div className="lg:col-span-5">
          <h2 className="statement">Or reach us directly</h2>
          <dl className="mt-8 space-y-6">
            {details.map(({ name, value }) => (
              <div key={name}>
                <dt className="text-muted">{name}</dt>
                <dd className="lead font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          {site.draft && <p className="mt-8 text-[0.9375rem] text-muted">The email address and telephone number are samples.</p>}
        </div>
      </section>
    </>
  );
}
