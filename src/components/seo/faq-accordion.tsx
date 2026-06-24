"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getFaqSchemaForItems } from "@/lib/seo";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
}

export function FaqAccordion({ items, title = "Frequently Asked Questions" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqSchemaForItems(items)),
        }}
      />
      <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold text-white mb-8">
        {title}
      </h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={item.question} className="glass rounded-xl overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-blue focus-visible:ring-inset"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
            >
              <span className="font-medium text-white pr-4">{item.question}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 text-nova-blue shrink-0 transition-transform",
                  openIndex === i && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-answer-${i}`}
              role="region"
              className={cn(
                "overflow-hidden transition-all",
                openIndex === i ? "max-h-96" : "max-h-0"
              )}
            >
              <p className="px-5 pb-5 text-muted-foreground leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
