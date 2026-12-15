import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "accent" | "brand" | "ghost" | "outline";

export function ButtonLink({
  variant = "accent",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={clsx("btn", `btn-${variant}`, className)} {...props} />;
}

export function Eyebrow({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <span className={clsx("eyebrow", center && "after:h-[3px] after:w-7 after:rounded after:bg-current")}>
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  center,
  dark,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={clsx("mb-10 max-w-[720px] md:mb-14", center && "mx-auto text-center")}>
      <Eyebrow center={center}>{eyebrow}</Eyebrow>
      <h2 className={clsx("h-section mb-3", dark && "text-white")}>{title}</h2>
      {text && <p className={clsx("text-lg", dark ? "text-[#9fb0cc]" : "text-muted")}>{text}</p>}
    </div>
  );
}

export function CheckList({ items, dark, cols }: { items: readonly string[]; dark?: boolean; cols?: boolean }) {
  return (
    <ul className={clsx("grid gap-3", cols && "sm:grid-cols-2")}>
      {items.map((t) => (
        <li key={t} className={clsx("flex items-start gap-3 font-medium", dark ? "text-[#e3e9f4]" : "text-ink")}>
          <svg viewBox="0 0 24 24" className="mt-0.5 size-5 flex-none text-ok" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m9 11 3 3L22 4" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}
