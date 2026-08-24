import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { getReadingTime } from "@/lib/reading-time";
import { formatDate } from "@/lib/format-date";
import type { BlogPost } from "@/content/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  const readingTime = getReadingTime(post.content);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block transition-transform duration-300 hover:-translate-y-1.5"
    >
      <CoverImage
        src={post.image}
        alt={post.imageAlt}
        seed={post.coverSeed}
        label={post.title}
        variant="editorial"
        className="aspect-[16/10]"
        zoomOnHover
      />
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-accent">{post.category}</p>
      <h3 className="mt-1.5 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span aria-hidden="true">·</span>
        <span>{readingTime} daqiqa o&apos;qish</span>
      </div>
    </Link>
  );
}
