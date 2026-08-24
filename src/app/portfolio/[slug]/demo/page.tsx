import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KafeLandingDemo } from "@/components/demos/KafeLandingDemo";
import { FitnesLandingDemo } from "@/components/demos/FitnesLandingDemo";
import { OnlaynKursLandingDemo } from "@/components/demos/OnlaynKursLandingDemo";
import { getProjectBySlug, projects } from "@/content/projects";

interface DemoPageProps {
  params: Promise<{ slug: string }>;
}

const demoComponents = {
  "kafe-landing-page": KafeLandingDemo,
  "fitnes-landing-page": FitnesLandingDemo,
  "onlayn-kurs-landing-page": OnlaynKursLandingDemo,
} as const;

export function generateStaticParams() {
  return projects.filter((project) => project.hasLiveDemo).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return {
    title: project ? `${project.title} — namuna sahifa` : "Namuna sahifa",
    // Demo pages showcase fictional client copy, not the studio's own content —
    // keep them out of search results so they never compete with real site pages.
    robots: { index: false, follow: true },
  };
}

export default async function ProjectDemoPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const Demo = demoComponents[slug as keyof typeof demoComponents];

  if (!Demo) notFound();

  return <Demo />;
}
