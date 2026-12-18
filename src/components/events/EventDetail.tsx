"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { MediaCarousel } from "@/components/ui/MediaCarousel";
import { rich, RICH_LINK } from "@/components/ui/rich";
import type { PastEvent } from "@/data/events";

export function EventDetail({ event }: { event: PastEvent }) {
  const { t, locale } = useLanguage();
  const copy = t.events.items[event.key];
  const nodes: Record<string, ReactNode> = {};
  for (const [token, { label, href }] of Object.entries(event.tokens)) {
    nodes[token] = href ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={RICH_LINK}>
        {label}
      </a>
    ) : (
      <em>{label}</em>
    );
  }

  return (
    <article className="pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="text-center mb-10 px-6">
        <Link
          href={`/${locale}#events`}
          className="text-[10px] tracking-[0.2em] uppercase text-stone hover:text-charcoal transition-colors"
        >
          ← {t.events.back}
        </Link>
      </div>
      <header className="text-center mb-8 px-6">
        <h1 className="font-serif text-xl md:text-2xl font-light tracking-[0.06em] text-charcoal mb-2">{copy.title}</h1>
        <p className="text-[10px] tracking-[0.2em] uppercase text-stone">{copy.date}</p>
      </header>
      <MediaCarousel items={event.gallery} shape="portrait" />
      <div className="max-w-2xl mx-auto px-6 mt-10 space-y-5 text-center text-charcoal/70 leading-loose text-sm md:text-base font-light">
        {copy.summary.map((paragraph) => (
          <p key={paragraph}>{rich(paragraph, nodes)}</p>
        ))}
      </div>
    </article>
  );
}
