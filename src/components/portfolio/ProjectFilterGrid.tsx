"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { cn } from "@/lib/cn";
import type { Project, ProjectCategory } from "@/content/projects";

interface FilterOption {
  value: ProjectCategory | "all";
  label: string;
}

export function ProjectFilterGrid({ projects, filters }: { projects: Project[]; filters: FilterOption[] }) {
  const [active, setActive] = useState<FilterOption["value"]>("all");

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  );

  return (
    <div>
      <div role="group" aria-label="Loyihalarni filtrlash" className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = filter.value === active;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActive(filter.value)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-accent bg-accent-solid text-accent-foreground"
                  : "border-border text-muted hover:border-accent hover:text-accent",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-base font-medium text-foreground">
            {projects.length === 0 ? "Hozircha portfolio bo'sh" : "Bu toifada hozircha loyiha yo'q"}
          </p>
          <p className="mt-2 text-sm text-muted">
            {projects.length === 0
              ? "Tez orada bu yerda yangi loyihalar paydo bo'ladi."
              : "Boshqa toifani tanlang yoki barcha loyihalarni ko'ring."}
          </p>
        </div>
      )}
    </div>
  );
}
