import { Award, BadgeCheck, Handshake, ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const badges = [
  { icon: ShieldCheck, title: "Authorized DHA & Bahria Dealer", text: "Registered with society offices" },
  { icon: BadgeCheck, title: "100% Verified Files & Plots", text: "Ownership & dues checked first" },
  { icon: Award, title: "12+ Years Market Experience", text: "Since 2013 in Lahore & Islamabad" },
  { icon: Handshake, title: "Direct Owner Meetings", text: "No chain of middlemen" },
];

const hubs = [
  "DHA Lahore",
  "Bahria Town",
  "DHA Islamabad",
  "DHA Bahawalpur",
  "Bahria Orchard",
  "DHA Multan",
  "Lake City",
  "Gulberg Greens",
];

export default function TrustBar() {
  return (
    <section aria-label="Why trust us" className="border-y border-line bg-mist">
      <div className="container-x grid grid-cols-2 gap-px overflow-hidden py-8 lg:grid-cols-4">
        {badges.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08} y={16} className="flex items-start gap-3 p-3 sm:p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald/15 bg-white text-emerald shadow-sm">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold leading-snug text-navy">{title}</span>
              <span className="mt-1 hidden text-xs text-muted sm:block">{text}</span>
            </span>
          </Reveal>
        ))}
      </div>

      {/* Editorial marquee of the hubs we cover */}
      <div className="relative flex overflow-hidden border-t border-line bg-white py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center">
          {[...hubs, ...hubs].map((h, i) => (
            <span key={i} className="flex items-center whitespace-nowrap px-6 font-display text-3xl italic text-navy/80 sm:text-4xl">
              {h}
              <span className="ml-12 size-1.5 rounded-full bg-emerald" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
