import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { getFeaturedProjects } from "@/content/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Portfolio"
            title="Tanlangan ishlar"
            description="Landing page, veb-sayt, Telegram bot va prezentatsiya bo'yicha namuna loyihalar."
          />
          <Link
            href="/portfolio"
            className="hidden items-center gap-1.5 text-sm font-medium text-accent sm:inline-flex"
          >
            Barcha loyihalar
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <FadeIn key={project.slug} delay={index * 80}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-muted">Hozircha namoyish uchun loyihalar mavjud emas.</p>
        )}

        <Link
          href="/portfolio"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent sm:hidden"
        >
          Barcha loyihalar
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
