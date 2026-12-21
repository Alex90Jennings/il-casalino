"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MediaCarousel } from "@/components/ui/MediaCarousel";
import { rich, RICH_LINK } from "@/components/ui/rich";
import { PAST_EVENTS } from "@/data/events";

export function PastEventsSection() {
  const { t } = useLanguage();

  return (
    <section id="events" className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="text-center mb-12 px-6">
        <h2 className="font-serif text-2xl md:text-3xl font-light tracking-[0.1em] uppercase text-charcoal mb-5">
          {t.events.heading}
        </h2>
        <div className="w-8 h-px bg-stone-light mx-auto mb-5" />
        <p className="text-sm text-charcoal/60 font-light">{t.events.intro}</p>
      </div>

      <div className="space-y-20 md:space-y-28">
        {PAST_EVENTS.map((event) => {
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
            <article key={event.key}>
              <header className="text-center mb-8 px-6">
                <h3 className="font-serif text-xl md:text-2xl font-light tracking-[0.06em] text-charcoal mb-2">
                  {copy.title}
                </h3>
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
        })}
      </div>
    </section>
  );
}
