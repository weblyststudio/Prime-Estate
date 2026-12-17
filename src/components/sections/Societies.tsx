"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useSearch } from "@/context/SearchContext";
import { societies } from "@/data/societies";
import { scrollToId } from "@/lib/scroll";
import { waLink } from "@/lib/whatsapp";
import Counter from "@/components/ui/Counter";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import type { Society } from "@/types";

/**
 * Prime Societies directory.
 * Desktop: hover-to-expand accordion cards. Mobile: swipeable snap carousel.
 * Tapping a card filters the listings grid; the chat button opens an inquiry.
 */
export default function Societies() {
  const [active, setActive] = useState(0);
  const { setFilters } = useSearch();

  const showListings = (s: Society) => {
    setFilters({ society: s.id, purpose: "all", type: "all" });
    scrollToId("listings");
  };

  return (
    <section id="societies" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div className="bg-blueprint absolute inset-0 opacity-[0.06] invert" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          invert
          eyebrow="Prime Societies"
          title="Where Pakistan's smart money is moving."
          accent={["smart", "money"]}
          description="Live inventory and average price trends across the societies we're authorized in. Tap a society to see its listings."
        />

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:h-[520px] lg:overflow-visible lg:px-0">
          {societies.map((s, i) => (
            <motion.div
              key={s.id}
              onMouseEnter={() => setActive(i)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative h-[440px] w-[82vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-3xl transition-[flex] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[340px] lg:h-full lg:w-auto lg:max-w-none lg:shrink ${
                active === i ? "lg:flex-[2.4]" : "lg:flex-1"
              }`}
            >
              <SmartImage
                src={s.image}
                alt={`${s.name} society`}
                sizes="(min-width: 1024px) 40vw, 85vw"
                className="transition-transform duration-[1.4s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/5" />

              {/* Card is a button for the "filter" action; inquiry is a separate link. */}
              <button
                type="button"
                onClick={() => showListings(s)}
                className="absolute inset-0 z-10 flex flex-col justify-end p-6 text-left"
                aria-label={`Show ${s.name} listings`}
              >
                <span className="mb-auto flex items-center gap-1.5 self-start rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  <TrendingUp className="size-3.5 text-emerald-300" /> +{s.trend}% / yr
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  {s.city}
                </span>
                <span className="mt-2 whitespace-nowrap font-display text-4xl leading-none">{s.name}</span>
                <span className={`mt-3 text-sm text-slate-300 transition-opacity duration-500 ${active === i ? "" : "lg:opacity-0"}`}>
                  {s.blurb}
                </span>

                <span
                  className={`mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 transition-opacity duration-500 ${
                    active === i ? "" : "lg:opacity-0"
                  }`}
                >
                  <span>
                    <span className="block text-2xl font-bold">
                      <Counter to={s.activePlots} />
                    </span>
                    <span className="text-xs text-slate-400">Active listings</span>
                  </span>
                  <span>
                    <span className="block text-sm font-bold leading-tight">{s.avgPrice}</span>
                    <span className="text-xs text-slate-400">Avg. price</span>
                  </span>
                </span>
              </button>

              <div className="absolute right-4 top-4 z-20 flex gap-2">
                <a
                  href={waLink(
                    `Assalam o Alaikum, I'd like the latest rates & available options in ${s.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-whatsapp"
                  aria-label={`Quick inquiry about ${s.name} on WhatsApp`}
                >
                  <MessageCircle className="size-5" />
                </a>
                <span className="pointer-events-none grid size-11 place-items-center rounded-full bg-white text-navy transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
