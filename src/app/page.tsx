import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { Process } from "@/components/sections/Process";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { CTA } from "@/components/ui/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <FeaturedProjects />
      <WhyWorkWithMe />
      <Process />
      <AboutPreview />
      <CTA
        eyebrow="Aloqa"
        title="Loyihangiz bormi?"
        description="Keling, g'oyangizni haqiqiy raqamli mahsulotga aylantiramiz."
        primaryLabel="Loyiha boshlash"
        primaryHref="/contact"
        secondaryLabel="Bog'lanish"
        secondaryHref="/contact"
      />
    </>
  );
}
