"use client";

import { useLanguage } from "@/context/LanguageContext";
import { MediaCarousel } from "@/components/ui/MediaCarousel";
import { PAST_EVENTS } from "@/data/events";

// Events reel — one cover photo per event in the rooms-reel format; the active
// slide links to the event's own page, which holds its full gallery.
export function PastEventsSection() {
  const { t, locale } = useLanguage();
  const covers = PAST_EVENTS.map((event) => ({
    kind: "image" as const,
    ...event.cover,
    href: `/${locale}/events/${event.slug}`,
  }));

  return (
    <section id="events" className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="text-center mb-12 px-6">
        <h2 className="font-serif text-2xl md:text-3xl font-light tracking-[0.1em] uppercase text-charcoal mb-5">
          {t.events.heading}
        </h2>
        <div className="w-8 h-px bg-stone-light mx-auto mb-5" />
        <p className="text-sm text-charcoal/60 font-light">{t.events.intro}</p>
      </div>

      <MediaCarousel items={covers} showCaptions />
    </section>
  );
}
