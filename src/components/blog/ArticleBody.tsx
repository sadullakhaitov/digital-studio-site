import type { ContentBlock } from "@/content/blog";

export function ArticleBody({ content }: { content: ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2 key={index} className="pt-2 text-2xl font-semibold tracking-tight text-foreground">
              {block.text}
            </h2>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="text-base leading-relaxed text-muted">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
