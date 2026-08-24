import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogCard } from "@/components/cards/BlogCard";
import { blogPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Veb-sayt, landing page, Telegram bot va prezentatsiya mavzularida foydali va amaliy maqolalar.",
  path: "/blog",
});

const sortedPosts = [...blogPosts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <Breadcrumbs items={[{ name: "Bosh sahifa", path: "/" }, { name: "Blog", path: "/blog" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Blog"
            title="Maqolalar"
            description="Veb-sayt, landing page, Telegram bot va prezentatsiya mavzularida foydali va amaliy maqolalar."
            className="mt-8 max-w-3xl"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          {sortedPosts.length > 0 ? (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {sortedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border py-16 text-center">
              <p className="text-base font-medium text-foreground">Hozircha maqolalar mavjud emas</p>
              <p className="mt-2 text-sm text-muted">Tez orada bu yerda yangi maqolalar paydo bo&apos;ladi.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
