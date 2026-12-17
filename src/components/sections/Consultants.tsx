"use client";

import { motion } from "framer-motion";
import { Languages, Phone, Star } from "lucide-react";
import { consultants } from "@/data/consultants";
import { telLink, waLink } from "@/lib/whatsapp";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Consultants() {
  return (
    <section id="team" className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Senior Consultants"
          title="Talk to a specialist, not a call centre."
          accent={["specialist,"]}
          description="One-tap WhatsApp to the advisor who handles exactly your kind of deal."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {consultants.map((c, i) => (
            <motion.article
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-line bg-white p-6"
            >
              <div className="absolute -right-16 -top-16 size-44 rounded-full bg-emerald/5 transition-transform duration-700 group-hover:scale-150" />
              <div className="relative flex items-center gap-4">
                <span className="relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-navy to-navy-soft font-display text-2xl text-white">
                  {c.initials}
                  <span className="absolute -bottom-1 -right-1 size-4 rounded-full border-[3px] border-white bg-emerald" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">{c.name}</h3>
                  <p className="text-sm font-semibold text-emerald">{c.role}</p>
                </div>
              </div>

              <p className="relative mt-5 text-sm leading-relaxed text-ink">{c.focus}</p>
              <div className="relative mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted">
                <span className="flex items-center gap-1.5">
                  <Star className="size-3.5 fill-amber text-amber" /> {c.experience} experience
                </span>
                <span className="flex items-center gap-1.5">
                  <Languages className="size-3.5" /> {c.languages}
                </span>
              </div>

              <div className="relative mt-6 grid grid-cols-[1fr_auto] gap-2">
                <a
                  href={waLink(c.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp text-sm font-semibold text-white transition hover:brightness-105"
                >
                  <WhatsAppIcon className="size-5" /> WhatsApp {c.name.split(" ")[0]}
                </a>
                <a
                  href={telLink()}
                  className="grid min-h-12 w-12 place-items-center rounded-xl border border-line text-navy transition hover:border-navy"
                  aria-label={`Call ${c.name}`}
                >
                  <Phone className="size-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
