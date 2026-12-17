"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, ClipboardCheck, Users } from "lucide-react";
import { useState, type ReactNode } from "react";
import { societyOptions, typeOptions } from "@/data/options";
import { formatPKR } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Segmented from "@/components/ui/Segmented";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Intent = "sell" | "rent";

const sizes = ["5 Marla", "8 Marla", "10 Marla", "1 Kanal", "2 Kanal"];
const societyChoices = [...societyOptions.filter((o) => o.value !== "all").map((o) => o.label), "Other"];
const typeChoices = typeOptions.filter((o) => o.value !== "all").map((o) => o.label);

const steps = [
  { icon: ClipboardCheck, title: "Share the basics", text: "Society, size & your demand — 60 seconds." },
  { icon: Camera, title: "Free valuation & shoot", text: "We verify the file and photograph the property." },
  { icon: Users, title: "Matched serious buyers", text: "Only pre-qualified clients, direct meetings." },
];

const inputCls =
  "min-h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] font-semibold text-navy outline-none transition focus:border-emerald";

export default function SellWithUs() {
  const [step, setStep] = useState<1 | 2>(1);
  const [intent, setIntent] = useState<Intent>("sell");
  const [society, setSociety] = useState(societyChoices[0]);
  const [ptype, setPtype] = useState(typeChoices[0]);
  const [size, setSize] = useState("10 Marla");
  const [block, setBlock] = useState("");
  const [demand, setDemand] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const demandValue = Number(demand.replace(/[^\d]/g, "")) || 0;

  const submit = () => {
    if (!demandValue || !name.trim()) {
      setError("Please add your demand and name.");
      return;
    }
    setError("");
    const msg = [
      `Assalam o Alaikum, I want to ${intent === "sell" ? "SELL" : "RENT OUT"} my property:`,
      `🏷️ Type: ${ptype}`,
      `📍 Society: ${society}${block ? ` — ${block}` : ""}`,
      `📐 Size: ${size}`,
      `💰 Demand: ${formatPKR(demandValue, intent === "rent")}`,
      `👤 Owner: ${name.trim()}`,
      "Please list it with you.",
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="sell" className="py-20 sm:py-28">
      <div className="container-x grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="List Your Property"
            title="Sell or rent out faster — to verified buyers."
            accent={["faster"]}
            description="Owners across DHA & Bahria trust us with exclusive mandates. No listing fee — we earn only when you close."
          />
          <ol className="mt-10 space-y-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <li className="flex items-start gap-4 rounded-2xl border border-line p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-soft text-emerald">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-navy">
                      <span className="mr-2 font-display text-lg italic text-emerald">0{i + 1}</span>
                      {title}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[28px] border border-line bg-white p-5 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.35)] sm:p-8">
            {/* Step indicator */}
            <div className="flex items-center justify-between">
              <p className="text-lg font-bold text-navy">
                {step === 1 ? "Property details" : "Your demand"}
              </p>
              <span className="text-sm font-semibold text-muted">Step {step} of 2</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-emerald"
                animate={{ width: step === 1 ? "50%" : "100%" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="relative mt-6 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                {step === 1 ? (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    <Field label="I want to">
                      <Segmented
                        label="Sell or rent"
                        options={[
                          { value: "sell", label: "Sell" },
                          { value: "rent", label: "Rent Out" },
                        ]}
                        value={intent}
                        onChange={setIntent}
                      />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Society">
                        <select value={society} onChange={(e) => setSociety(e.target.value)} className={inputCls}>
                          {societyChoices.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Property type">
                        <select value={ptype} onChange={(e) => setPtype(e.target.value)} className={inputCls}>
                          {typeChoices.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <Field label="Plot size">
                      <div className="flex flex-wrap gap-2">
                        {sizes.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSize(s)}
                            aria-pressed={size === s}
                            className={`min-h-11 rounded-xl border px-4 text-sm font-semibold transition ${
                              size === s
                                ? "border-navy bg-navy text-white"
                                : "border-line text-ink hover:border-slate-400"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </Field>
                    <Field label="Phase / Block (optional)">
                      <input
                        value={block}
                        onChange={(e) => setBlock(e.target.value)}
                        placeholder="e.g. Phase 6, Block H"
                        className={inputCls}
                      />
                    </Field>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-navy text-[15px] font-semibold text-white transition hover:bg-navy-soft"
                    >
                      Continue <ArrowRight className="size-4" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-2 rounded-xl bg-mist px-4 py-3 text-sm text-ink">
                      <CheckCircle2 className="size-4 shrink-0 text-emerald" />
                      <span className="truncate">
                        {intent === "sell" ? "Sell" : "Rent out"} · {ptype} · {size} · {society}
                      </span>
                    </div>
                    <Field label={intent === "rent" ? "Monthly rent demand (PKR)" : "Demand (PKR)"}>
                      <input
                        inputMode="numeric"
                        value={demandValue ? demandValue.toLocaleString("en-IN") : ""}
                        onChange={(e) => setDemand(e.target.value)}
                        placeholder={intent === "rent" ? "e.g. 1,50,000" : "e.g. 4,25,00,000"}
                        className={inputCls}
                      />
                      <span className="mt-1.5 block min-h-5 text-sm font-semibold text-emerald">
                        {demandValue ? formatPKR(demandValue, intent === "rent") : ""}
                      </span>
                    </Field>
                    <Field label="Your name">
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        autoComplete="name"
                        className={inputCls}
                      />
                    </Field>
                    {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
                    <div className="grid grid-cols-[auto_1fr] gap-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="grid min-h-14 w-14 place-items-center rounded-2xl border border-line text-navy"
                        aria-label="Back"
                      >
                        <ArrowLeft className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={submit}
                        className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-4 text-[15px] font-semibold text-white transition hover:brightness-105"
                      >
                        <WhatsAppIcon className="size-5" /> Send Listing on WhatsApp
                      </button>
                    </div>
                    <p className="text-center text-xs text-muted">
                      Opens WhatsApp with your details pre-filled. Nothing is stored on this site.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      {children}
    </div>
  );
}
