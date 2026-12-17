"use client";

import { motion } from "framer-motion";
import { Ruler } from "lucide-react";
import { useMemo, useState } from "react";
import { areaUnits, convertArea, type AreaUnit } from "@/lib/area";
import { formatNumber } from "@/lib/format";

const presets: { label: string; value: number; unit: AreaUnit }[] = [
  { label: "5 Marla", value: 5, unit: "marla225" },
  { label: "10 Marla", value: 10, unit: "marla225" },
  { label: "1 Kanal", value: 1, unit: "kanal" },
  { label: "2 Kanal", value: 2, unit: "kanal" },
];

/** Marla / Kanal / Sq.ft converter — every unit updates as you type. */
export default function AreaConverter() {
  const [unit, setUnit] = useState<AreaUnit>("marla225");
  const [raw, setRaw] = useState("10");

  const value = parseFloat(raw);
  const results = useMemo(() => convertArea(value, unit), [value, unit]);

  return (
    <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-5 shadow-sm sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-emerald-soft text-emerald">
          <Ruler className="size-5" />
        </span>
        <div>
          <h3 className="text-lg font-bold text-navy">Marla / Kanal Converter</h3>
          <p className="text-xs text-muted">1 Kanal = 20 Marla = 4,500 sq.ft (DHA standard)</p>
        </div>
      </div>

      {/* Input */}
      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <label className="flex min-h-14 flex-col justify-center rounded-2xl border border-line px-4 focus-within:border-emerald">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">Value</span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            className="w-full bg-transparent text-xl font-bold text-navy outline-none"
            aria-label="Area value"
          />
        </label>
        <label className="flex min-h-14 flex-col justify-center rounded-2xl border border-line px-4 focus-within:border-emerald">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">Unit</span>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as AreaUnit)}
            className="w-full cursor-pointer bg-transparent text-[15px] font-semibold text-navy outline-none"
          >
            {areaUnits
              .filter((u) => u.input)
              .map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
          </select>
        </label>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setRaw(String(p.value));
              setUnit(p.unit);
            }}
            className="min-h-10 rounded-full border border-line px-4 text-sm font-semibold text-ink transition hover:border-emerald hover:text-emerald"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <ul className="mt-6 grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3">
        {areaUnits.map((u) => {
          const isSource = u.id === unit;
          return (
            <li
              key={u.id}
              className={`flex flex-col justify-between rounded-2xl p-4 transition-colors ${
                isSource ? "bg-navy text-white" : "bg-mist text-navy"
              }`}
            >
              <span className={`text-xs font-semibold ${isSource ? "text-emerald-300" : "text-muted"}`}>
                {u.short}
              </span>
              <motion.span
                key={`${u.id}-${results[u.id]}`}
                initial={{ opacity: 0.3, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 break-all text-xl font-bold tabular-nums"
              >
                {formatNumber(results[u.id])}
              </motion.span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
