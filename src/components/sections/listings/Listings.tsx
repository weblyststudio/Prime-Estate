"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SearchX, X } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { societyLabel, typeLabel } from "@/data/options";
import { agencyWhatsApp } from "@/lib/whatsapp";
import SectionHeading from "@/components/ui/SectionHeading";
import Segmented from "@/components/ui/Segmented";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import PropertyCard from "./PropertyCard";
import type { Purpose } from "@/types";

const tabs: { value: Purpose | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
  { value: "files", label: "Files" },
];

export default function Listings() {
  const { filters, setFilter, results, reset } = useSearch();

  const chips = [
    filters.society !== "all" && { key: "society" as const, label: societyLabel(filters.society) },
    filters.type !== "all" && { key: "type" as const, label: typeLabel(filters.type) },
  ].filter(Boolean) as { key: "society" | "type"; label: string }[];

  return (
    <section id="listings" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Listings"
            title="Hand-picked, verified & ready for transfer."
            accent={["verified"]}
            description="Use the search above or the quick filters — results update instantly. Tap Schedule Visit to book on WhatsApp."
          />
          <div className="w-full max-w-sm lg:w-80">
            <Segmented
              label="Filter by purpose"
              options={tabs}
              value={filters.purpose}
              onChange={(v) => setFilter("purpose", v)}
              size="sm"
            />
          </div>
        </div>

        {/* Active filter chips */}
        <div className="mt-8 flex min-h-9 flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-navy">
            {results.length} {results.length === 1 ? "property" : "properties"}
          </span>
          <AnimatePresence>
            {chips.map((c) => (
              <motion.button
                key={c.key}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setFilter(c.key, "all")}
                className="flex min-h-9 items-center gap-1.5 rounded-full bg-emerald-soft px-3 font-semibold text-emerald-deep"
              >
                {c.label} <X className="size-3.5" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence>
            {results.map((l, i) => (
              <PropertyCard key={l.id} listing={l} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-mist px-6 py-12 text-center"
          >
            <SearchX className="size-10 text-muted" />
            <p className="mt-4 text-lg font-bold text-navy">No exact match listed online</p>
            <p className="mt-2 text-sm text-muted">
              Most of our inventory is off-market. Tell us what you need and we&apos;ll share options
              privately.
            </p>
            <div className="mt-6 flex w-full flex-col gap-2 sm:flex-row">
              <a
                href={agencyWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald px-4 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="size-4" /> Ask an agent
              </a>
              <button
                type="button"
                onClick={reset}
                className="min-h-12 flex-1 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-navy"
              >
                Reset filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
