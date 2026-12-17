"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Building2, MapPin, RotateCcw, Search } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { purposeOptions, societyOptions, typeOptions } from "@/data/options";
import { scrollToId } from "@/lib/scroll";
import Segmented from "@/components/ui/Segmented";
import SelectField from "@/components/ui/SelectField";

/** Hero search card — filters the listings grid in real time. */
export default function HeroSearch() {
  const { filters, setFilter, results, isFiltered, reset } = useSearch();

  return (
    <div className="rounded-[28px] border border-line bg-white/90 p-3 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-4">
      <Segmented
        label="Purpose"
        options={purposeOptions}
        value={filters.purpose === "all" ? null : filters.purpose}
        onChange={(v) => setFilter("purpose", filters.purpose === v ? "all" : v)}
        size="sm"
      />

      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        <SelectField
          label="City / Society"
          icon={MapPin}
          value={filters.society}
          options={societyOptions}
          onChange={(v) => setFilter("society", v)}
        />
        <SelectField
          label="Property Type"
          icon={Building2}
          value={filters.type}
          options={typeOptions}
          onChange={(v) => setFilter("type", v)}
        />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollToId("listings")}
          className="group flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-2xl bg-navy px-5 text-[15px] font-semibold text-white transition hover:bg-navy-soft active:scale-[0.99]"
        >
          <Search className="size-[18px] transition-transform group-hover:scale-110" />
          Show
          <span className="relative inline-flex h-6 min-w-6 items-center justify-center overflow-hidden rounded-md bg-emerald px-1.5 text-sm tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={results.length}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {results.length}
              </motion.span>
            </AnimatePresence>
          </span>
          matching {results.length === 1 ? "listing" : "listings"}
        </button>
        <AnimatePresence>
          {isFiltered && (
            <motion.button
              type="button"
              onClick={reset}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 56 }}
              exit={{ opacity: 0, width: 0 }}
              className="grid min-h-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-line text-muted hover:text-navy"
              aria-label="Reset filters"
            >
              <RotateCcw className="size-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
