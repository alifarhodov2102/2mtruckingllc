"use client";

import clsx from "clsx";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { site } from "@/lib/site";

export function ErrorText({ error, id }: { error?: FieldError | { message?: string }; id: string }) {
  if (!error?.message) return null;
  return (
    <span id={id} role="alert" className="text-sm font-medium text-accent-600">
      {error.message}
    </span>
  );
}

function Label({ htmlFor, children, required }: { htmlFor?: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="font-semibold text-ink">
      {children}
      {required && <span className="text-accent"> *</span>}
    </label>
  );
}

type Base = {
  name: string;
  label: string;
  reg: UseFormRegisterReturn;
  error?: FieldError;
  required?: boolean;
  span?: boolean;
};

export function TextField({ name, label, reg, error, required, span, ...rest }: Base & Omit<ComponentProps<"input">, "name">) {
  const id = `f-${name}`;
  return (
    <div className={clsx("flex min-w-0 flex-col gap-1.5", span && "sm:col-span-2")}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <input id={id} className="control" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest} {...reg} />
      <ErrorText error={error} id={`${id}-err`} />
    </div>
  );
}

export function TextArea({ name, label, reg, error, required, ...rest }: Base & Omit<ComponentProps<"textarea">, "name">) {
  const id = `f-${name}`;
  return (
    <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
      <Label htmlFor={id} required={required}>{label}</Label>
      <textarea id={id} className="control min-h-[120px] resize-y" aria-invalid={!!error} {...rest} {...reg} />
      <ErrorText error={error} id={`${id}-err`} />
    </div>
  );
}

export function SelectField({ name, label, reg, error, required, span, options }: Base & { options: readonly string[] }) {
  const id = `f-${name}`;
  return (
    <div className={clsx("flex min-w-0 flex-col gap-1.5", span && "sm:col-span-2")}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <select id={id} className="control" defaultValue="" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...reg}>
        <option value="">Select…</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ErrorText error={error} id={`${id}-err`} />
    </div>
  );
}

/** Chip-style checkbox group. */
export function Pills({ label, reg, options }: { label: string; reg: UseFormRegisterReturn; options: readonly string[] }) {
  return (
    <fieldset className="min-w-0 sm:col-span-2">
      <legend className="mb-1.5 font-semibold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative cursor-pointer">
            <input type="checkbox" value={o} className="peer absolute opacity-0" {...reg} />
            <span className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-[#d4dae5] bg-white px-4 py-2 font-medium text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-[#b4bdcc]">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FormSection({ num, title, children }: { num: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="mt-7 min-w-0 border-t border-line pt-7 first:mt-0 first:border-t-0 first:pt-0">
      <legend className="float-left mb-5 flex w-full items-center gap-3 font-head text-[1.35rem] font-bold text-ink uppercase">
        <span className="grid size-[30px] place-items-center rounded-full bg-ink text-base text-white">{num}</span>
        {title}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export function Honeypot({ reg }: { reg: UseFormRegisterReturn }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Leave this empty <input type="text" tabIndex={-1} autoComplete="off" {...reg} /></label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={pending} className="btn btn-accent w-full">
      {pending ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Send className="size-[1.1em]" aria-hidden />}
      <span>{pending ? "Sending…" : children}</span>
    </button>
  );
}

export function FormAlert({ kind, children }: { kind: "error" | "success"; children: ReactNode }) {
  const Icon = kind === "error" ? CircleAlert : CircleCheck;
  return (
    <div role="alert" className={clsx("mt-4 flex items-start gap-3 rounded-[10px] px-4 py-3.5 font-medium", kind === "error" ? "bg-[#fdecea] text-accent-600" : "bg-[#e9f7ef] text-[#136b39]")}>
      <Icon className="mt-0.5 size-5 flex-none" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function SuccessCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-2 py-8 text-center md:py-12">
      <div className="mx-auto mb-5 grid size-[76px] place-items-center rounded-full bg-[#e9f7ef] text-ok">
        <CircleCheck className="size-10" aria-hidden />
      </div>
      <h3 className="mb-2 text-[2rem] uppercase">{title}</h3>
      <p className="mb-2">{text}</p>
      <p className="mb-6">
        Need us now? Call <a href={`tel:${site.phoneTel}`} className="font-semibold text-brand">{site.phone}</a>
      </p>
      <Link href="/" className="btn btn-outline">Back to Home</Link>
    </div>
  );
}

export function sendErrorMessage(err: unknown) {
  const notConfigured = err instanceof Error && err.message === "not-configured";
  return (
    <>
      {notConfigured ? "The online form is not connected yet. " : "Sorry, we couldn’t send your form. Please try again or "}
      {notConfigured ? "Please call us at " : "call "}
      <a href={`tel:${site.phoneTel}`} className="underline">{site.phone}</a>.
    </>
  );
}
