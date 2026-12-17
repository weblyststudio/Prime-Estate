import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string[];
  description?: string;
  align?: "left" | "center";
  /** Light text for dark sections. */
  invert?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  invert = false,
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Reveal y={12}>
        <p
          className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
            invert ? "text-emerald-300" : "text-emerald"
          }`}
        >
          <span className="h-px w-6 bg-current" />
          {eyebrow}
        </p>
      </Reveal>
      <h2
        className={`text-balance text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl ${
          invert ? "text-white" : "text-navy"
        }`}
      >
        <SplitWords text={title} accent={accent} />
      </h2>
      {description && (
        <Reveal delay={0.15} y={16}>
          <p
            className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
              invert ? "text-slate-300" : "text-muted"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
