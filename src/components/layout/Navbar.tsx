"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { navLinks, site } from "@/config/site";
import { agencyWhatsApp, telLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Logo from "./Logo";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-line/80 bg-white/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium xl:px-4 text-ink transition hover:text-navy"
                >
                  {l.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-emerald transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={telLink()}
              className="hidden min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-navy transition hover:bg-slate-100 xl:flex"
            >
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
            <a
              href={agencyWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-emerald px-4 text-sm font-semibold text-white shadow-lg shadow-emerald/25 transition hover:bg-emerald-deep sm:px-5"
            >
              <WhatsAppIcon className="size-[18px]" />
              <span className="hidden sm:inline">WhatsApp Agent</span>
              <span className="sm:hidden">Agent</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-navy lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Reading progress */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-emerald"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-x-0 top-[72px] z-40 border-b border-line bg-white/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="container-x flex flex-col py-4">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between border-b border-line/70 text-lg font-semibold text-navy"
                  >
                    {l.label}
                    <span className="text-sm text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
