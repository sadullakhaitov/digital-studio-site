import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA } from "@/components/ui/CTA";
import { ProjectFilterGrid } from "@/components/portfolio/ProjectFilterGrid";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description: "Landing page, veb-sayt, Telegram bot va prezentatsiya bo'yicha namuna loyihalar to'plami.",
  path: "/portfolio",
});

const filters = [
  { value: "all" as const, label: "Barchasi" },
  ...services.map((service) => ({ value: service.slug, label: service.title })),
];

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <Breadcrumbs items={[{ name: "Bosh sahifa", path: "/" }, { name: "Portfolio", path: "/portfolio" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Loyihalar"
            description="Har xil yo'nalishdagi namuna ishlar — landing page'dan Telegram botgacha."
            className="mt-8 max-w-3xl"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectFilterGrid projects={projects} filters={filters} />
        </Container>
      </section>

      <CTA
        title="Loyihangiz shunga o'xshashmi?"
        description="G'oyangizni muhokama qilaylik va eng to'g'ri yechimni birga tanlaylik."
      />
    </>
  );
}
