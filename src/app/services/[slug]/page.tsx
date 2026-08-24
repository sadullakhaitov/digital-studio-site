import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQ } from "@/components/ui/FAQ";
import { CTA } from "@/components/ui/CTA";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { serviceIconMap } from "@/components/icons/service-icons";
import { services, getServiceBySlug } from "@/content/services";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = serviceIconMap[service.icon];
  const relatedProjects = projects.filter((project) => project.category === service.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Bosh sahifa", path: "/" },
              { name: "Xizmatlar", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{service.h1}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{service.heroSubtext}</p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">Bu nima?</h2>
            <div className="mt-4 space-y-4">
              {service.whatIsIt.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-foreground">Kimlarga kerak?</h2>
            <ul className="mt-4 space-y-3">
              {service.whoNeedsIt.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Afzalliklar" title="Nima uchun bu yechim ishlaydi" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, index) => (
              <FadeIn key={benefit.title} delay={index * 80}>
                <h3 className="text-base font-semibold text-foreground">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Tarkibi" title="Xizmatga nimalar kiradi" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="border-t border-border py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Portfolio" title="Shu yo'nalishdagi namuna loyihalar" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="border-t border-border py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Savol-javob" title="Ko'p beriladigan savollar" />
          <div className="mt-8">
            <FAQ items={service.faq} />
          </div>
        </Container>
      </section>

      <CTA
        eyebrow="Aloqa"
        title={`${service.title} bo'yicha loyiha boshlaymizmi?`}
        description="Loyihangiz haqida qisqacha ma'lumot yuboring — 1 kun ichida javob beraman."
        primaryLabel="Loyiha boshlash"
        primaryHref="/contact"
      />
    </>
  );
}
