/**
 * Pakistani land-unit conversions. Everything converts through square feet.
 * Kanal follows the DHA / Lahore standard: 1 Kanal = 20 Marla × 225 sq.ft = 4,500 sq.ft.
 */

export type AreaUnit = "marla225" | "marla272" | "kanal" | "sqft" | "sqyd" | "sqm";

export const areaUnits: { id: AreaUnit; label: string; short: string; sqft: number; input: boolean }[] = [
  { id: "marla225", label: "Marla (225 sq.ft · Lahore/DHA)", short: "Marla (225)", sqft: 225, input: true },
  { id: "marla272", label: "Marla (272.25 sq.ft)", short: "Marla (272)", sqft: 272.25, input: true },
  { id: "kanal", label: "Kanal (20 Marla)", short: "Kanal", sqft: 4500, input: true },
  { id: "sqft", label: "Square Feet", short: "Sq. Ft", sqft: 1, input: true },
  { id: "sqyd", label: "Square Yards", short: "Sq. Yards", sqft: 9, input: false },
  { id: "sqm", label: "Square Metres", short: "Sq. Metres", sqft: 10.7639, input: false },
];

/** Convert `value` in `from` units to every unit. */
export function convertArea(value: number, from: AreaUnit): Record<AreaUnit, number> {
  const fromUnit = areaUnits.find((u) => u.id === from)!;
  const sqft = (Number.isFinite(value) ? value : 0) * fromUnit.sqft;
  return Object.fromEntries(areaUnits.map((u) => [u.id, sqft / u.sqft])) as Record<
    AreaUnit,
    number
  >;
}
