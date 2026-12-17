"use client";

import { Calculator, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { formatGrouped, formatPKR } from "@/lib/format";
import { estimateTransferCost } from "@/lib/transfer-cost";
import { waLink } from "@/lib/whatsapp";
import Segmented from "@/components/ui/Segmented";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const quickPrices = [
  { label: "95 Lac", value: 9_500_000 },
  { label: "2.5 Cr", value: 25_000_000 },
  { label: "4.25 Cr", value: 42_500_000 },
  { label: "12.5 Cr", value: 125_000_000 },
];

type FilerStatus = "filer" | "nonfiler";

/** Buyer closing-cost estimate with Filer / Non-Filer toggle. */
export default function CostEstimator() {
  const [raw, setRaw] = useState("42500000");
  const [status, setStatus] = useState<FilerStatus>("filer");

  const price = Number(raw.replace(/[^\d]/g, "")) || 0;
  const isFiler = status === "filer";
  const estimate = useMemo(() => estimateTransferCost(price, isFiler), [price, isFiler]);
  const nonFilerExtra = useMemo(
    () => estimateTransferCost(price, false).taxes - estimateTransferCost(price, true).taxes,
    [price],
  );

  const message = [
    "Assalam o Alaikum, I used your Transfer Cost Estimator:",
    `Property price: ${formatPKR(price)}`,
    `Status: ${isFiler ? "Filer" : "Non-Filer"}`,
    `Estimated taxes & fees: ${formatPKR(estimate.taxes)}`,
    `Estimated total: ${formatPKR(estimate.total)}`,
    "Please guide me on the exact closing cost.",
  ].join("\n");

  return (
    <div className="flex h-full flex-col rounded-[28px] bg-navy p-5 text-white shadow-xl shadow-navy/20 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-emerald-300">
          <Calculator className="size-5" />
        </span>
        <div>
          <h3 className="text-lg font-bold">Quick Deal Cost Breakdown</h3>
          <p className="text-xs text-slate-400">Buyer-side transfer &amp; tax estimate (Punjab)</p>
        </div>
      </div>

      <label className="mt-6 flex min-h-16 flex-col justify-center rounded-2xl border border-white/15 bg-white/5 px-4 focus-within:border-emerald-400">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Property price (PKR)
        </span>
        <input
          inputMode="numeric"
          value={price ? formatGrouped(price) : ""}
          placeholder="e.g. 2,50,00,000"
          onChange={(e) => setRaw(e.target.value)}
          className="w-full bg-transparent text-xl font-bold tabular-nums outline-none placeholder:text-slate-500"
          aria-label="Property price in PKR"
        />
        <span className="text-xs font-semibold text-emerald-300">{price ? formatPKR(price) : " "}</span>
      </label>

      <div className="mt-3 flex flex-wrap gap-2">
        {quickPrices.map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={() => setRaw(String(q.value))}
            className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition ${
              price === q.value
                ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                : "border-white/15 text-slate-300 hover:border-white/40"
            }`}
          >
            {q.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <Segmented
          dark
          label="Tax status"
          options={[
            { value: "filer", label: "Filer" },
            { value: "nonfiler", label: "Non-Filer" },
          ]}
          value={status}
          onChange={setStatus}
        />
      </div>

      <ul className="mt-5 divide-y divide-white/10 text-sm">
        {estimate.lines.map((l) => (
          <li key={l.label} className="flex items-center justify-between gap-3 py-2.5">
            <span>
              <span className="block font-semibold">{l.label}</span>
              <span className="text-xs text-slate-400">{l.note}</span>
            </span>
            <span className="font-semibold tabular-nums">PKR {formatGrouped(l.amount)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-2xl bg-white p-4 text-navy">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold text-muted">Taxes &amp; fees</span>
          <span className="font-bold tabular-nums">{formatPKR(estimate.taxes)}</span>
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <span className="text-sm font-bold">Total closing cost</span>
          <span className="whitespace-nowrap text-xl font-bold tabular-nums text-emerald">{formatPKR(estimate.total)}</span>
        </div>
      </div>

      {!isFiler && nonFilerExtra > 0 && (
        <p className="mt-3 rounded-xl bg-amber/15 px-3 py-2 text-xs font-medium text-amber-200">
          Becoming a filer could save you about {formatPKR(nonFilerExtra)} on this deal.
        </p>
      )}

      <p className="mt-3 flex gap-1.5 text-[11px] leading-relaxed text-slate-400">
        <Info className="mt-0.5 size-3.5 shrink-0" />
        Indicative estimate only — rates change with each budget and vary by society. Confirm with
        our advisor before paying.
      </p>

      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white transition hover:brightness-105 active:scale-[0.99]"
      >
        <WhatsAppIcon className="size-5" /> Discuss With Advisor on WhatsApp
      </a>
    </div>
  );
}
