import { range, summaries } from "@/content/catalogue";
import { FinalCta } from "@/sections/home/FinalCta";
import { Figures } from "@/sections/home/Figures";
import { GlobalPresence } from "@/sections/home/GlobalPresence";
import { Hero } from "@/sections/home/Hero";
import { Insights } from "@/sections/home/Insights";
import { Introduction } from "@/sections/home/Introduction";
import { Manufacturing } from "@/sections/home/Manufacturing";
import { Molecule } from "@/sections/home/Molecule";
import { Products } from "@/sections/home/Products";
import { Quality } from "@/sections/home/Quality";
import { Research } from "@/sections/home/Research";
import { Sustainability } from "@/sections/home/Sustainability";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Products title={range.title} items={summaries} />
      <Molecule />
      <Manufacturing />
      <Figures />
      <Quality />
      <Research />
      <Sustainability />
      <GlobalPresence />
      <Insights />
      <FinalCta />
    </>
  );
}
