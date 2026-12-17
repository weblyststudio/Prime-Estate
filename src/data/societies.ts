import type { Society } from "@/types";

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

/** Society directory cards. Counts and trends are demo figures. */
export const societies: Society[] = [
  {
    id: "dha-lahore",
    name: "DHA Lahore",
    city: "Lahore",
    activePlots: 184,
    avgPrice: "PKR 3.9 Crore / 10 Marla",
    trend: 8.4,
    image: unsplash("photo-1600585154340-be6161a56a0c"),
    blurb: "Phases 1–13 · houses, plots & CCA commercial",
  },
  {
    id: "bahria-town",
    name: "Bahria Town",
    city: "Lahore · Rawalpindi",
    activePlots: 156,
    avgPrice: "PKR 1.6 Crore / 10 Marla",
    trend: 6.1,
    image: unsplash("photo-1512917774080-9991f1c4c750"),
    blurb: "Sector C, E, F & Phase 7–8 commercial",
  },
  {
    id: "dha-islamabad",
    name: "DHA Islamabad",
    city: "Islamabad · Rawalpindi",
    activePlots: 112,
    avgPrice: "PKR 2.4 Crore / 10 Marla",
    trend: 5.2,
    image: unsplash("photo-1600607687939-ce8a6c25118c"),
    blurb: "Phase 1–5 · allocated plots & files",
  },
  {
    id: "dha-bahawalpur",
    name: "DHA Bahawalpur",
    city: "Bahawalpur",
    activePlots: 68,
    avgPrice: "PKR 95 Lac / 10 Marla",
    trend: 11.7,
    image: unsplash("photo-1582407947304-fd86f028f716"),
    blurb: "Early-stage files with instalment plans",
  },
];
