import { useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "./lib/export-image";

type Variant = "primary" | "secondary" | "ghost" | "soft";
type Size = "sm" | "md" | "icon";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-ouro-700 text-white hover:bg-ouro-800",
  secondary: "border border-linha bg-white text-tinta hover:border-ouro-600",
  ghost: "text-tinta hover:bg-papel-escuro",
  soft: "bg-papel-escuro text-ouro-800 hover:bg-linha",
};
const SIZES: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm [&_svg]:size-4",
  md: "h-11 px-5 [&_svg]:size-[1.15rem]",
  icon: "size-10 [&_svg]:size-[1.15rem]",
};

export function buttonClass({ variant = "primary", size = "md" }: { variant?: Variant; size?: Size } = {}, extra?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ouro-600 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    extra,
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

export function Card({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-linha bg-white p-5 shadow-sm", className)}>
      {title && <h2 className="mb-4 font-display text-lg font-bold text-tinta">{title}</h2>}
      {children}
    </section>
  );
}

export function Field({
  label,
  hint,
  optional,
  children,
}: {
  label: string;
  hint?: string;
  optional?: boolean;
  children: (props: { id: string }) => ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-bold text-tinta">
        <span>
          {label} {optional && <span className="font-normal text-cinza">(opcional)</span>}
        </span>
        {hint && <span className="text-xs font-normal text-cinza">{hint}</span>}
      </label>
      {children({ id })}
    </div>
  );
}

const control =
  "w-full rounded-xl border border-linha bg-white px-3.5 text-[0.95rem] text-tinta placeholder:text-cinza/70 focus:border-ouro-600 focus:outline-2 focus:outline-ouro-600/30";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, "h-11", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(control, "resize-y py-2.5 leading-relaxed", className)} {...props} />;
}

export function Checkbox({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-2.5 text-[0.95rem] text-tinta", className)}>
      <input type="checkbox" className="size-5 accent-ouro-700" {...props} />
      {label}
    </label>
  );
}

export function Segmented<T extends string>({
  name,
  legend,
  value,
  onChange,
  options,
}: {
  name: string;
  legend: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="flex rounded-xl bg-papel-escuro p-1">
        {options.map((o) => (
          <label key={o.value} className="flex-1">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
            <span className="block cursor-pointer rounded-lg px-3 py-2 text-center text-sm font-bold text-cinza peer-checked:bg-white peer-checked:text-tinta peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-ouro-600">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
