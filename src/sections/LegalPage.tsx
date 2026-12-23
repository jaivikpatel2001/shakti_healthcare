import { PageHead } from "@/components/ui/PageHead";
import type { Legal } from "@/content/legal";

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export const LegalPage = ({ title, lead, note, sections }: Legal) => (
  <>
    <PageHead title={title} lead={lead} contents={sections.map((section) => ({ id: anchor(section.title), label: section.title }))} />
    <div className="wrap section">
      <p className="max-w-[68ch]">
        {note}
      </p>
      {sections.map((section) => (
        <section key={section.title} id={anchor(section.title)} className="mt-10 max-w-[68ch]">
          <h2 className="subhead">{section.title}</h2>
          <div className="mt-3 space-y-3 text-muted">
            {section.body.map((text) => (
              <p key={text}>
                {text}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  </>
);
