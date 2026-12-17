/** Shared types used across data, filters and components. */

export type Purpose = "buy" | "rent" | "files";

export type SocietyId = "dha-lahore" | "bahria-town" | "dha-islamabad" | "dha-bahawalpur";

export type PropertyType = "house" | "plot" | "commercial";

export type ListingStatus = "For Sale" | "Hot Deal" | "Possession Ready" | "For Rent";

export interface Listing {
  id: string;
  title: string;
  purpose: Purpose;
  society: SocietyId;
  type: PropertyType;
  status: ListingStatus;
  /** Price in PKR. For rent listings this is the monthly rent. */
  price: number;
  /** Plot size label shown on the card, e.g. "10 Marla", "1 Kanal". */
  size: string;
  /** Exact phase / block, e.g. "DHA Phase 6, Block H". */
  location: string;
  beds?: number;
  baths?: number;
  image: string;
  /** Short selling points shown as chips. */
  highlights: string[];
}

export interface Society {
  id: SocietyId;
  name: string;
  city: string;
  activePlots: number;
  avgPrice: string;
  /** Yearly average price trend in percent (+ / -). */
  trend: number;
  image: string;
  blurb: string;
}

export interface Consultant {
  name: string;
  role: string;
  focus: string;
  experience: string;
  languages: string;
  initials: string;
  message: string;
}

export interface SearchFilters {
  /** "all" until the visitor picks Buy / Rent / Files. */
  purpose: Purpose | "all";
  society: SocietyId | "all";
  type: PropertyType | "all";
}
