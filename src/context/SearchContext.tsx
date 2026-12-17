"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { listings } from "@/data/listings";
import type { Listing, SearchFilters } from "@/types";

/**
 * Shared search state. The hero search bar and the society cards write to it;
 * the listings grid reads the filtered results — all in real time.
 */

const DEFAULT_FILTERS: SearchFilters = { purpose: "all", society: "all", type: "all" };

interface SearchContextValue {
  filters: SearchFilters;
  setFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  setFilters: (next: Partial<SearchFilters>) => void;
  reset: () => void;
  results: Listing[];
  isFiltered: boolean;
}

const SearchContext = createContext<SearchContextValue | null>(null);

export function filterListings(all: Listing[], f: SearchFilters): Listing[] {
  return all.filter(
    (l) =>
      (f.purpose === "all" || l.purpose === f.purpose) &&
      (f.society === "all" || l.society === f.society) &&
      (f.type === "all" || l.type === f.type),
  );
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setAll] = useState<SearchFilters>(DEFAULT_FILTERS);

  const setFilter = useCallback<SearchContextValue["setFilter"]>(
    (key, value) => setAll((prev) => ({ ...prev, [key]: value })),
    [],
  );
  const setFilters = useCallback(
    (next: Partial<SearchFilters>) => setAll((prev) => ({ ...prev, ...next })),
    [],
  );
  const reset = useCallback(() => setAll(DEFAULT_FILTERS), []);

  const value = useMemo<SearchContextValue>(
    () => ({
      filters,
      setFilter,
      setFilters,
      reset,
      results: filterListings(listings, filters),
      isFiltered:
        filters.purpose !== "all" || filters.society !== "all" || filters.type !== "all",
    }),
    [filters, setFilter, setFilters, reset],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used inside <SearchProvider>");
  return ctx;
}
