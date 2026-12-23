import { PageHero } from "@/components/common/PageHero";
import type { Legal } from "@/content/legal";

export function LegalPage({ title, lead, note, sections }: Legal) {
  return (
    <>
      <PageHero title={title} lead={lead} />
      <div className="section wrap">
        <div className="max-w-[66ch] lg:ml-[25%]">
          <p className="text-muted">{note}</p>
          {sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="subhead">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
