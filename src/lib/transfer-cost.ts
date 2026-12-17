/**
 * Indicative buyer-side closing cost estimator (Punjab).
 *
 * ⚠️ Rates change with every federal & provincial budget. Update the numbers
 * below to the latest FBR / Punjab Board of Revenue notifications.
 * The page clearly labels the result as an estimate.
 */

/** Advance tax u/s 236K on purchase, by property value slab (PKR). */
const ADVANCE_TAX_236K = {
  filer: [
    { upTo: 50_000_000, rate: 0.015 },
    { upTo: 100_000_000, rate: 0.02 },
    { upTo: Infinity, rate: 0.025 },
  ],
  nonFiler: [
    { upTo: 50_000_000, rate: 0.105 },
    { upTo: 100_000_000, rate: 0.145 },
    { upTo: Infinity, rate: 0.185 },
  ],
};

const STAMP_DUTY = 0.01; // 1% of value
const TOWN_TAX = 0.01; // Registration / TMA / CVT-type charges (approx.)
const SOCIETY_TRANSFER_FEE = 75_000; // flat estimate, varies by society & size

export interface CostLine {
  label: string;
  note: string;
  amount: number;
}

export interface CostBreakdown {
  lines: CostLine[];
  taxes: number;
  total: number;
}

export function estimateTransferCost(price: number, isFiler: boolean): CostBreakdown {
  const value = Math.max(0, Number.isFinite(price) ? price : 0);
  const slabs = isFiler ? ADVANCE_TAX_236K.filer : ADVANCE_TAX_236K.nonFiler;
  const advRate = slabs.find((s) => value <= s.upTo)!.rate;

  const lines: CostLine[] = [
    {
      label: "Advance Tax (236K)",
      note: `${(advRate * 100).toFixed(1)}% · ${isFiler ? "Filer" : "Non-Filer"}`,
      amount: value * advRate,
    },
    { label: "Stamp Duty", note: "1% of value", amount: value * STAMP_DUTY },
    { label: "Registration / Town Tax", note: "≈1% of value", amount: value * TOWN_TAX },
    {
      label: "Society Transfer Fee",
      note: "Flat estimate",
      amount: value > 0 ? SOCIETY_TRANSFER_FEE : 0,
    },
  ];

  const taxes = lines.reduce((sum, l) => sum + l.amount, 0);
  return { lines, taxes, total: value + taxes };
}
