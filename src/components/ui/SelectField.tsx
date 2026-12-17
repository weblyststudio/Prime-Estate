import { ChevronDown, type LucideIcon } from "lucide-react";

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  icon?: LucideIcon;
}

/** Native <select> (best UX on mobile) wrapped in a styled shell. */
export default function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  icon: Icon,
}: SelectFieldProps<T>) {
  return (
    <label className="group relative flex min-h-14 flex-1 items-center gap-3 rounded-2xl border border-line bg-white px-4 transition hover:border-slate-300 focus-within:border-emerald">
      {Icon && <Icon className="size-5 shrink-0 text-emerald" aria-hidden />}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {label}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className="w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[15px] font-semibold text-navy outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </span>
      <ChevronDown className="pointer-events-none absolute right-4 size-4 text-muted" aria-hidden />
    </label>
  );
}
