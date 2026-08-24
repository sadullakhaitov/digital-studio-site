import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTA } from "@/components/ui/CTA";
import { CoverImage } from "@/components/ui/CoverImage";
import { BlogCard } from "@/components/cards/BlogCard";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from "@/content/blog";
import { getReadingTime } from "@/lib/reading-time";
import { formatDate } from "@/lib/format-date";
import { buildMetadata, articleJsonLd } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const readingTime = getReadingTime(post.content);
  const related = getRelatedPosts(post);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          author: post.author,
        })}
      />

      <article>
        <section className="border-b border-border py-16 sm:py-20">
          <Container className="max-w-3xl">
            <Breadcrumbs
              items={[
                { name: "Bosh sahifa", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <p className="mt-8 text-sm font-medium uppercase tracking-wider text-accent">{post.category}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span>{post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingTime} daqiqa o&apos;qish</span>
            </div>

            <CoverImage
              src={post.image}
              alt={post.imageAlt}
              seed={post.coverSeed}
              label={post.title}
              variant="editorial"
              className="mt-10 aspect-[16/9] w-full"
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
            />
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container className="max-w-3xl">
            <ArticleBody content={post.content} />
          </Container>
        </section>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-border py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="O'qing" title="Shunga o'xshash maqolalar" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTA
        eyebrow="Aloqa"
        title="Loyihangiz bormi?"
        description="Maqolada yozilganlarni amalda ko'rishni xohlaysizmi? Keling, gaplashaylik."
        primaryLabel="Loyiha boshlash"
        primaryHref="/contact"
      />
    </>
  );
}
