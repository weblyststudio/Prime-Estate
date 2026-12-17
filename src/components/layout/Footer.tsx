import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { navLinks, portfolio, site } from "@/config/site";
import { portfolioWhatsApp, telLink } from "@/lib/whatsapp";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy pb-36 pt-16 text-slate-400 md:pb-12">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{site.tagline}.</p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Explore
            </p>
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-9 items-center text-sm hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Office
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-400" /> {site.office}
              </li>
              <li>
                <a href={telLink()} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-emerald-400" /> {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-emerald-400" /> {site.email}
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-emerald-400" /> {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Concept demo — listings, figures and tax rates are illustrative.
          </p>
          <a
            href={portfolioWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-white"
          >
            Built by <span className="text-emerald-400">{portfolio.credit}</span> ·
            Get a site like this →
          </a>
        </div>
      </div>
    </footer>
  );
}
