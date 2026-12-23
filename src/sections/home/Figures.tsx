import { CountUp } from "@/components/animations/CountUp";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { figures, site } from "@/content/home";

/** The figures stand in the sky of the picture. The section colour is that sky, sampled from the top of each photo. */
export function Figures() {
  return (
    <section id="figures" className="relative overflow-hidden bg-[#9fc3ea] pb-[58vw] pt-16 text-ink lg:min-h-[calc(56.25vw+7rem)] lg:pb-0 lg:pt-24 dark:bg-[#001125]">
      <div className="absolute inset-x-0 bottom-0 mask-t-from-70% mask-t-to-100%">
        <Photo photo={site.day} sizes="100vw" className="aspect-4/3 md:aspect-video dark:hidden" />
        <Photo photo={site.night} sizes="100vw" className="hidden aspect-4/3 md:aspect-video dark:block" />
      </div>
      <div className="wrap relative">
        <h2 className="sr-only">The company at a glance</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[repeat(4,1fr)_1.3fr]">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="max-w-[11rem] font-medium">{figure.label}</dt>
              <dd className="text-[clamp(3.25rem,2rem+4.4vw,6.5rem)] font-medium leading-none tracking-[-0.04em]">
                <CountUp value={figure.value} />
              </dd>
            </div>
          ))}
        </dl>
        {figures.some((figure) => figure.sample) && <SampleNote className="mt-8 font-medium" />}
      </div>
    </section>
  );
}
