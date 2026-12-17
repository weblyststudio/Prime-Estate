import { portfolio, site } from "@/config/site";
import type { Listing } from "@/types";
import { formatPKR } from "./format";

/** Build a wa.me link with a pre-filled message. */
export function waLink(message: string, phone: string = site.phone): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const telLink = (phone: string = site.phone) => `tel:+${phone}`;

/** General enquiry to the agency. */
export const agencyWhatsApp = () =>
  waLink(`Assalam o Alaikum ${site.shortName}, I'd like to talk to a property agent.`);

/** "Want this site?" — goes to the website developer, not the agency. */
export const portfolioWhatsApp = () => waLink(portfolio.message, portfolio.phone);

/** "Schedule Visit" message for a single listing. */
export function visitMessage(l: Listing): string {
  return [
    `Assalam o Alaikum ${site.shortName},`,
    `I'd like to schedule a visit for:`,
    `🏠 ${l.title}`,
    `📍 ${l.location}`,
    `📐 ${l.size}`,
    `💰 ${formatPKR(l.price, l.purpose === "rent")}`,
    `Ref: ${l.id}`,
    `Please share a suitable time.`,
  ].join("\n");
}
