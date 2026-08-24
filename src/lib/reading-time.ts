import type { ContentBlock } from "@/content/blog";

const WORDS_PER_MINUTE = 200;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function getReadingTime(content: ContentBlock[]): number {
  const total = content.reduce((count, block) => {
    if (block.type === "list") {
      return count + wordCount(block.items.join(" "));
    }
    return count + wordCount(block.text);
  }, 0);

  return Math.max(1, Math.round(total / WORDS_PER_MINUTE));
}
