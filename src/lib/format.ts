/** Pakistani number formatting helpers (Crore / Lac). */

const CRORE = 10_000_000;
const LAC = 100_000;

const trim = (n: number, digits: number) =>
  n.toFixed(digits).replace(/\.?0+$/, "");

/**
 * PKR 4.25 Crore · PKR 95 Lac · PKR 1.80 Lac/Month
 * @param monthly true for rent prices
 */
export function formatPKR(amount: number, monthly = false): string {
  const suffix = monthly ? "/Month" : "";
  if (amount >= CRORE) return `PKR ${trim(amount / CRORE, 2)} Crore${suffix}`;
  if (amount >= LAC) {
    const lac = amount / LAC;
    return `PKR ${monthly ? lac.toFixed(2) : trim(lac, 2)} Lac${suffix}`;
  }
  return `PKR ${amount.toLocaleString("en-PK")}${suffix}`;
}

/** Full number with Pakistani grouping, e.g. 4,25,00,000 */
export function formatGrouped(amount: number): string {
  return Math.round(amount).toLocaleString("en-IN");
}

/** Compact number for converter outputs: max 4 decimals, no trailing zeros. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "0";
  if (Math.abs(n) >= 1000) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return trim(n, 4) || "0";
}
