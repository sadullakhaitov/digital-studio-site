import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { CoverImage } from "@/components/ui/CoverImage";
import { CTA } from "@/components/ui/CTA";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "lucide-react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { projects, getProjectBySlug, getRelatedProjects } from "@/content/projects";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/portfolio/${project.slug}`,
  });
}

const categoryLabels = Object.fromEntries(services.map((s) => [s.slug, s.title]));

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);

  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Bosh sahifa", path: "/" },
              { name: "Portfolio", path: "/portfolio" },
              { name: project.title, path: `/portfolio/${project.slug}` },
            ]}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge>{categoryLabels[project.category]}</Badge>
            {project.isDemo ? <Badge>Namuna loyiha</Badge> : null}
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{project.shortDescription}</p>

          {project.hasLiveDemo ? (
            <Button href={`/portfolio/${project.slug}/demo`} target="_blank" rel="noopener noreferrer" className="mt-6">
              Namuna sahifani ko&apos;rish
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}

          <CoverImage
            src={project.image}
            alt={project.imageAlt}
            seed={project.coverSeed}
            label={project.title}
            className="mt-10 aspect-[16/9] w-full"
            priority
            sizes="(min-width: 1024px) 1152px, 100vw"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">Umumiy ko&apos;rinish</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">Muammo</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">Yechim</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.solution}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">Natija</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.result}</p>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <h2 className="text-sm font-medium uppercase tracking-wider text-accent">Texnologiyalar</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-border px-3 py-1.5 text-sm text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-border py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Portfolio" title="Boshqa loyihalar" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedProject) => (
                <ProjectCard key={relatedProject.slug} project={relatedProject} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTA
        eyebrow="Aloqa"
        title="Shunga o'xshash narsa kerakmi?"
        description="Loyihangizni muhokama qilaylik — sizga mos yechimni birga topamiz."
        primaryLabel="Loyiha boshlash"
        primaryHref="/contact"
      />
    </>
  );
}
