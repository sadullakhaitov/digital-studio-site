import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoverImage } from "@/components/ui/CoverImage";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/content/projects";
import { services } from "@/content/services";

const categoryLabels = Object.fromEntries(services.map((s) => [s.slug, s.title])) as Record<
  Project["category"],
  string
>;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group transition-transform duration-300 hover:-translate-y-1.5">
      <Link href={`/portfolio/${project.slug}`} className="block">
        <CoverImage
          src={project.image}
          alt={project.imageAlt}
          seed={project.coverSeed}
          label={project.title}
          className="aspect-[4/3]"
          zoomOnHover
        />
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-accent">
              {categoryLabels[project.category]}
            </p>
            <h3 className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
              {project.title}
            </h3>
          </div>
          {project.isDemo ? <Badge className="shrink-0">Namuna loyiha</Badge> : null}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortDescription}</p>
        {project.technologies.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full bg-surface px-2.5 py-1 text-xs text-muted">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </Link>

      {project.hasLiveDemo ? (
        <Link
          href={`/portfolio/${project.slug}/demo`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Namuna sahifani ko&apos;rish
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
