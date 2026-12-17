"use client";

import { motion } from "framer-motion";
import { useId } from "react";

interface SegmentedProps<T extends string> {
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  label: string;
  size?: "sm" | "md";
  dark?: boolean;
}

/** Pill segmented control with a sliding active indicator (21st.dev style). */
export default function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  dark = false,
}: SegmentedProps<T>) {
  const layoutId = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex w-full gap-1 rounded-full p-1 ${dark ? "bg-white/10" : "bg-slate-100"}`}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`relative flex-1 whitespace-nowrap rounded-full px-3 font-semibold transition-colors ${
              size === "sm" ? "min-h-10 text-xs sm:text-sm" : "min-h-11 text-sm"
            } ${
              active
                ? dark
                  ? "text-navy"
                  : "text-white"
                : dark
                  ? "text-slate-300 hover:text-white"
                  : "text-muted hover:text-navy"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className={`absolute inset-0 rounded-full ${dark ? "bg-white" : "bg-navy"} shadow-sm`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
