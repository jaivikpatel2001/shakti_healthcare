import { EmailForm } from "@/components/ui/EmailForm";
import { Field, Message } from "@/components/ui/Field";
import { PageHead } from "@/components/ui/PageHead";
import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { audit, auditAreas, certificates, documents, guidelines } from "@/content/compliance";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "What we can prove, what you can ask for, and how to come and check. Every certificate we hold is listed here with its number.";
export const metadata = pageMeta("Compliance, documents and audits", lead, "/compliance");

export default function Compliance() {
  if (!isPageEnabled("/compliance")) return <ComingSoon name="compliance" />;
  return (
    <>
      <PageHead
        title="Compliance you can check"
        lead={lead}
        photo={photos.window}
        contents={[
          { id: "certificates", label: "Certificates" },
          { id: "guidelines", label: "Guidelines we work to" },
          { id: "documents", label: "Documents" },
          { id: "audit", label: "Plan an audit" },
        ]}
      />

      <section id="certificates" className="section wrap">
        <h2 className="title">Certificates and licences</h2>
        {site.draft && <p className="mt-4 max-w-2xl text-muted">The numbers and dates in this table are samples. They show the layout and are not certificates.</p>}
        <table className="mt-8 w-full text-left">
          <thead className="small text-muted max-md:sr-only">
            <tr>
              <th className="py-2 pr-6 font-medium">Certificate</th>
              <th className="py-2 pr-6 font-medium">Covers</th>
              <th className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map(({ name, covers, value }) => (
              <tr key={name} className="border-t border-steel align-top max-md:block max-md:py-4 md:*:py-4 md:*:pr-6">
                <th className="font-plate text-lg font-semibold max-md:block md:w-[36%]">{name}</th>
                <td className="text-muted max-md:block">{covers}</td>
                <td className="max-md:mt-1 max-md:block md:w-[32%]">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="guidelines" className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-4">Guidelines we work to</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {guidelines.map(({ name, text }) => (
              <div key={name}>
                <dt className="subhead">{name}</dt>
                <dd className="mt-2 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="documents" className="section wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title">Documents for your quality team</h2>
          <p className="mt-5 text-muted">Name the material and the documents you need. Some are sent straight away. Others, such as a process description, need a confidentiality agreement first.</p>
        </div>
        <div className="lg:col-span-7">
          <EmailForm subject="Document request" button="Prepare document request">
            <Field label="Material or CAS number" data-from="product" required />
            <fieldset className="mt-7">
              <legend className="font-semibold">Documents</legend>
              <div className="mt-2 grid gap-x-8 sm:grid-cols-2">
                {documents.map((name) => (
                  <label key={name} className="flex min-h-11 items-center gap-3">
                    <input type="checkbox" name="Documents" value={name} className="size-5 shrink-0 accent-action" />
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <Field label="Your name" autoComplete="name" required />
              <Field label="Company" autoComplete="organization" required />
            </div>
          </EmailForm>
        </div>
      </section>

      <section id="audit" className="bg-panel">
        <div className="wrap section">
          <h2 className="title max-w-2xl">Plan an audit</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {audit.map(({ when, title, text }) => (
              <li key={title} className="border-t-8 border-pipe pt-4">
                <p className="text-muted">{when}</p>
                <h3 className="subhead mt-1">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <div data-theme="light" className="mt-14 max-w-4xl text-ink">
            <EmailForm subject="Audit request" button="Prepare audit request">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <fieldset>
                  <legend className="font-semibold">Kind of audit</legend>
                  <div className="mt-2">
                    {["On site", "Remote", "Written questionnaire"].map((kind, i) => (
                      <label key={kind} className="flex min-h-11 items-center gap-3">
                        <input type="radio" name="Kind of audit" value={kind} defaultChecked={i === 0} className="size-5 accent-action" />
                        {kind}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="font-semibold">Areas to see</legend>
                  <div className="mt-2">
                    {auditAreas.map((area) => (
                      <label key={area} className="flex min-h-11 items-center gap-3">
                        <input type="checkbox" name="Areas to see" value={area} className="size-5 shrink-0 accent-action" />
                        {area}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field label="Material" />
                <Field label="Preferred month" type="month" />
                <Field label="Your name" autoComplete="name" required />
                <Field label="Company" autoComplete="organization" required />
                <Message label="Standard or special questions" className="sm:col-span-2" />
              </div>
            </EmailForm>
          </div>
        </div>
      </section>
    </>
  );
}
