import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EventDetail } from "@/components/events/EventDetail";
import { PAST_EVENTS } from "@/data/events";
import { SITE_URL as BASE_URL } from "@/lib/site";
import { it } from "@/translations/it";
import { en } from "@/translations/en";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return PAST_EVENTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = PAST_EVENTS.find((e) => e.slug === slug);
  if (!event) return {};
  const l = locale === "en" ? "en" : "it";
  const copy = (l === "en" ? en : it).events.items[event.key];
  const description = copy.summary[0].replace(/\{\{(\w+)\}\}/g, (_, token: string) => event.tokens[token]?.label ?? "");
  const path = (lang: string) => `${BASE_URL}/${lang}/events/${slug}`;
  return {
    title: { absolute: `${copy.title} | Il Casino Casalino` },
    description,
    alternates: {
      canonical: path(l),
      languages: { it: path("it"), en: path("en"), "x-default": path("it") },
    },
    openGraph: { url: path(l), title: copy.title, description, images: [event.cover.src] },
  };
}

export default async function EventPage({ params }: { params: Params }) {
  const { slug } = await params;
  const event = PAST_EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <EventDetail event={event} />
      </main>
      <Footer />
    </>
  );
}
