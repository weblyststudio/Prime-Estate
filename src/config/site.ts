/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit this one file to rebrand the whole site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Prime Estate & Consultants",
  shortName: "Prime Estate",
  descriptor: "Authorized Real Estate Brokerage",
  /** Live address, used for link previews. Change this if you move to a new domain. */
  url: "https://prime-estate-weblyst.vercel.app",
  tagline:
    "Verified Residential & Commercial Properties Across DHA, Bahria Town & Prime Societies",
  description:
    "Authorized DHA & Bahria Town real estate brokerage. Verified houses, plots, files and commercial property in DHA Lahore, Bahria Town, DHA Islamabad and DHA Bahawalpur — with direct owner meetings.",

  /** Phone in international format, digits only (used for wa.me + tel: links). */
  phone: "923059948787",
  /** Human-readable phone shown on the page. */
  phoneDisplay: "+92 305 9948787",
  email: "info@primeestate.pk",
  office: "Main Boulevard, DHA Phase 6, Lahore",
  hours: "Mon – Sat · 10:00 am – 8:00 pm",

  /** Listing count shown in the hero badge. */
  verifiedListings: "500+",
} as const;

/**
 * Portfolio / "Want this site?" call-to-action.
 * This is the floating button that lets visitors of the demo contact the
 * website developer (you) instead of the fictional agency.
 */
export const portfolio = {
  phone: "923059948787",
  label: "Want this site?",
  subLabel: "Get one for your business",
  message:
    "Hi! I saw the Prime Estate demo website in your portfolio and I'm interested in a website for my business. Can we discuss?",
  credit: "Weblyst Studio",
} as const;

/** Smooth-scroll navigation links (href must match a section id). */
export const navLinks = [
  { label: "Featured Listings", href: "#listings" },
  { label: "Societies", href: "#societies" },
  { label: "Area Converter", href: "#tools" },
  { label: "Sell With Us", href: "#sell" },
  { label: "Contact", href: "#contact" },
] as const;
