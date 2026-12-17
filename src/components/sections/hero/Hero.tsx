"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, CalendarCheck, TrendingUp } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { site } from "@/config/site";
import SmartImage from "@/components/ui/SmartImage";
import SplitWords from "@/components/ui/SplitWords";
import HeroSearch from "./HeroSearch";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Parallax: image drifts slower than the page, cards drift faster.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Background: blueprint grid + emerald glow */}
      <div
        className="bg-blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_20%,black_20%,transparent_70%)]"
        aria-hidden
      />
      <div className="absolute -left-40 -top-40 size-[520px] rounded-full bg-emerald/10 blur-3xl" aria-hidden />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
        {/* Copy + search */}
        <div>
          <motion.a
            href="#listings"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex min-h-9 items-center gap-2.5 rounded-full border border-emerald/20 bg-emerald-soft py-1.5 pl-2 pr-4 text-[13px] font-semibold text-emerald-deep"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald" />
            </span>
            {site.verifiedListings} Verified Listings Ready for Transfer
          </motion.a>

          <h1 className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] text-navy sm:text-6xl lg:text-[3.5rem] xl:text-[4.4rem]">
            <SplitWords
              immediate
              delay={0.15}
              text="Verified homes, plots & files you can actually trust."
              accent={["trust."]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {site.tagline}. Every file checked, every owner met in person.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="mt-8"
          >
            <HeroSearch />
          </motion.div>
        </div>

        {/* Visual (desktop / tablet) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, clipPath: "inset(12% 12% 12% 12% round 32px)" }}
          animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
          className="relative hidden aspect-[4/5] lg:block"
        >
          <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
            <SmartImage
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
              alt="Modern villa exterior at dusk"
              priority
              sizes="(min-width: 1024px) 45vw, 0px"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />

          <motion.div style={{ y: cardY }} className="absolute -left-10 bottom-16 w-64">
            <FloatCard
              icon={<BadgeCheck className="size-5" />}
              title="File verified"
              text="DHA Phase 7 · Block U · NOC cleared"
              delay={1.1}
            />
          </motion.div>
          <motion.div style={{ y: cardY }} className="absolute -right-6 top-12 w-56">
            <FloatCard
              icon={<TrendingUp className="size-5" />}
              title="+8.4% this year"
              text="Avg. DHA Lahore plot appreciation"
              delay={1.3}
            />
          </motion.div>
          <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-navy backdrop-blur">
            <CalendarCheck className="size-4 text-emerald" /> Site visits 7 days a week
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatCard({
  icon,
  title,
  text,
  delay,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className="flex items-start gap-3 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-2xl shadow-navy/20 backdrop-blur-xl"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-soft text-emerald">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-bold text-navy">{title}</span>
        <span className="mt-0.5 block text-xs leading-snug text-muted">{text}</span>
      </span>
    </motion.div>
  );
}
