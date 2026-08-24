"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface FaqItem {
  question: string;
  answer: string;
}

export function FAQ({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <dl className="divide-y divide-border border-y border-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const answerId = `${baseId}-answer-${index}`;

        return (
          <div key={item.question}>
            <dt>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-foreground"
              >
                {item.question}
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted transition-transform duration-200",
                    isOpen && "rotate-180 text-accent",
                  )}
                  aria-hidden="true"
                />
              </button>
            </dt>
            <dd id={answerId} hidden={!isOpen} className="pb-5 pr-8 text-sm leading-relaxed text-muted">
              {item.answer}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
