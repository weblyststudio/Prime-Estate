import type { Purpose, PropertyType, SocietyId } from "@/types";

/** Options for the hero search bar. Labels are what the visitor sees. */

export const purposeOptions: { value: Purpose; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
  { value: "files", label: "Files / Investment" },
];

export const societyOptions: { value: SocietyId | "all"; label: string }[] = [
  { value: "all", label: "All Societies" },
  { value: "dha-lahore", label: "DHA Lahore" },
  { value: "bahria-town", label: "Bahria Town" },
  { value: "dha-islamabad", label: "DHA Islamabad" },
  { value: "dha-bahawalpur", label: "DHA Bahawalpur" },
];

export const typeOptions: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "house", label: "House / Villa" },
  { value: "plot", label: "Residential Plot" },
  { value: "commercial", label: "Commercial Plaza / Shop" },
];

export const societyLabel = (id: SocietyId | "all") =>
  societyOptions.find((o) => o.value === id)?.label ?? "";

export const typeLabel = (t: PropertyType | "all") =>
  typeOptions.find((o) => o.value === t)?.label ?? "";
