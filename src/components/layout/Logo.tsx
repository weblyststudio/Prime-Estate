import { site } from "@/config/site";

/** Monogram + wordmark. `light` for dark backgrounds. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} — home`}>
      <span className="relative grid size-10 place-items-center rounded-xl bg-navy text-white shadow-lg shadow-navy/20">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path d="M4 20V9l8-5 8 5v11" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 20v-6h6v6" stroke="#34d399" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-emerald" />
      </span>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`text-[17px] font-bold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          Prime Estate
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
            light ? "text-slate-400" : "text-muted"
          }`}
        >
          &amp; Consultants
        </span>
      </span>
    </a>
  );
}
