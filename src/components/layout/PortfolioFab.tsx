"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { portfolio } from "@/config/site";
import { portfolioWhatsApp } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/**
 * Floating "Want this site?" button — for portfolio visitors.
 * Opens WhatsApp to the website developer with a pre-typed enquiry.
 * Sits above the mobile action bar on phones.
 */
export default function PortfolioFab() {
  return (
    <motion.a
      href={portfolioWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${portfolio.label} ${portfolio.subLabel} on WhatsApp`}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-[88px] right-3 z-50 flex items-center gap-2.5 rounded-full border border-white/10 bg-navy py-1.5 pl-1.5 pr-4 md:gap-3 md:py-2 md:pl-2 text-white shadow-2xl shadow-navy/40 md:bottom-6 md:right-6 md:pr-5"
    >
      <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-whatsapp">
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-whatsapp/60" />
        <WhatsAppIcon className="relative size-5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="flex items-center gap-1 text-sm font-bold">
          {portfolio.label} <Sparkles className="size-3.5 text-amber" />
        </span>
        <span className="hidden text-[11px] font-medium text-slate-400 group-hover:text-slate-300 md:block">
          {portfolio.subLabel}
        </span>
      </span>
    </motion.a>
  );
}
