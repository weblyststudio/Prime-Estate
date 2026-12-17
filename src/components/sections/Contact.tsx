"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Clock, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { site } from "@/config/site";
import { agencyWhatsApp, telLink } from "@/lib/whatsapp";
import SplitWords from "@/components/ui/SplitWords";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/** Closing call-to-action with a scroll-driven "card grows into view" effect. */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 32]);

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-28">
      <div className="container-x">
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative overflow-hidden bg-emerald-deep px-6 py-14 text-white sm:px-12 sm:py-20"
        >
          <div className="bg-blueprint absolute inset-0 opacity-20 invert" aria-hidden />
          <div className="absolute -bottom-32 -right-32 size-96 rounded-full bg-emerald blur-3xl" aria-hidden />

          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Contact
              </p>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                <SplitWords text="Ready to see it in person?" accent={["person?"]} />
              </h2>
              <p className="mt-5 max-w-lg text-emerald-50/80">
                Book a site visit today — we&apos;ll arrange a direct meeting with the owner and walk
                you through the file before you pay a single rupee.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={agencyWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white px-6 font-semibold text-navy transition hover:bg-emerald-50"
                >
                  <WhatsAppIcon className="size-5 text-whatsapp" /> Chat on WhatsApp
                </a>
                <a
                  href={telLink()}
                  className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 font-semibold transition hover:bg-white/10"
                >
                  <Phone className="size-5" /> {site.phoneDisplay}
                </a>
              </div>
            </div>

            <ul className="space-y-3 text-sm">
              <li className="flex gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                <MapPin className="size-5 shrink-0 text-emerald-200" />
                <span>
                  <span className="block font-semibold">Head Office</span>
                  <span className="text-emerald-50/80">{site.office}</span>
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                <Clock className="size-5 shrink-0 text-emerald-200" />
                <span>
                  <span className="block font-semibold">Office Hours</span>
                  <span className="text-emerald-50/80">{site.hours} · Sunday visits by appointment</span>
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
