"use client";

import { motion } from "framer-motion";
import { Bath, BedDouble, CalendarCheck, MapPin, Maximize2, Phone } from "lucide-react";
import { formatPKR } from "@/lib/format";
import { telLink, visitMessage, waLink } from "@/lib/whatsapp";
import SmartImage from "@/components/ui/SmartImage";
import type { Listing, ListingStatus } from "@/types";

const statusStyle: Record<ListingStatus, string> = {
  "For Sale": "bg-navy text-white",
  "Hot Deal": "bg-amber text-navy",
  "Possession Ready": "bg-emerald text-white",
  "For Rent": "bg-white text-navy",
};

const purposeLabel = { buy: "Buy", rent: "Rent", files: "File / Investment" } as const;

export default function PropertyCard({ listing, index }: { listing: Listing; index: number }) {
  const l = listing;
  const isRent = l.purpose === "rent";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(15,23,42,0.35)]"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
          <SmartImage
            src={l.image}
            alt={`${l.title} — ${l.location}`}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow ${statusStyle[l.status]}`}
        >
          {l.status}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {purposeLabel[l.purpose]}
        </span>
        <p className="absolute bottom-3 left-4 right-4 text-xl font-bold tracking-tight text-white">
          {formatPKR(l.price, isRent)}
        </p>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-bold leading-snug text-navy">{l.title}</h3>
        <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted">
          <MapPin className="mt-0.5 size-4 shrink-0 text-emerald" />
          {l.location}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-3 text-sm font-semibold text-ink">
          <li className="flex items-center gap-1.5">
            <Maximize2 className="size-4 text-muted" /> {l.size}
          </li>
          {l.beds !== undefined && (
            <li className="flex items-center gap-1.5">
              <BedDouble className="size-4 text-muted" /> {l.beds} Beds
            </li>
          )}
          {l.baths !== undefined && (
            <li className="flex items-center gap-1.5">
              <Bath className="size-4 text-muted" /> {l.baths} Baths
            </li>
          )}
        </ul>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {l.highlights.map((h) => (
            <li key={h} className="rounded-md bg-mist px-2 py-1 text-[11px] font-semibold text-muted">
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-5">
          <a
            href={waLink(visitMessage(l))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald px-3 text-sm font-semibold text-white transition hover:bg-emerald-deep active:scale-[0.98]"
          >
            <CalendarCheck className="size-4" /> Schedule Visit
          </a>
          <a
            href={telLink()}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-navy transition hover:border-navy active:scale-[0.98]"
            aria-label={`Call agent about ${l.title}`}
          >
            <Phone className="size-4" /> <span>Call Agent</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
