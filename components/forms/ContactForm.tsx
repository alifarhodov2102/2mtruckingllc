"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Check, LoaderCircle } from "lucide-react";

import { contactSchema, contactToFields, sendForm, type ContactData, type ContactInput } from "@/lib/forms";
import { site } from "@/lib/site";
import { phoneInputProps } from "@/lib/phone";

export function ContactForm() {
  const startedAt = useRef(Date.now());
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState<"config" | "send" | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "", website: "" },
  });

  const phoneReg = register("phone");

  const onSubmit = async (d: ContactData) => {
    setFailed(null);
    try {
      await sendForm({ form: "contact", fields: contactToFields(d), website: d.website, startedAt: startedAt.current });
      setDone(true);
    } catch (e) {
      setFailed(e instanceof Error && e.message === "not-configured" ? "config" : "send");
    }
  };

  if (done)
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-night text-white"><Check className="size-8" strokeWidth={3} aria-hidden /></span>
        <p className="display text-3xl">Message sent</p>
        <p className="mt-3 text-steel">We’ll get back to you shortly. For anything urgent, call {site.phoneShort}.</p>
      </div>
    );

  const input = (bad: boolean) => clsx("field", bad ? "border-bad" : "border-line");
  const label = "mb-2 block text-[15px] font-semibold";
  const err = "mt-2 block text-[15px] font-medium text-bad";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className={label}>Name</label>
        <input id="c-name" autoComplete="name" className={input(!!errors.name)} aria-invalid={!!errors.name} {...register("name")} />
        {errors.name && <span className={err}>{errors.name.message}</span>}
      </div>
      <div>
        <label htmlFor="c-email" className={label}>Email</label>
        <input id="c-email" type="email" autoComplete="email" className={input(!!errors.email)} aria-invalid={!!errors.email} {...register("email")} />
        {errors.email && <span className={err}>{errors.email.message}</span>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-phone" className={label}>Phone <span className="font-normal text-steel">(optional)</span></label>
        <input id="c-phone" className={input(!!errors.phone)} aria-invalid={!!errors.phone} {...phoneReg} {...phoneInputProps(phoneReg.onChange)} />
        {errors.phone && <span className={err}>{errors.phone.message}</span>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-msg" className={label}>What do you need moved?</label>
        <textarea id="c-msg" rows={5} placeholder="Pickup and delivery cities, dates, freight type, weight…" className={clsx(input(!!errors.message), "min-h-[140px] py-3.5")} aria-invalid={!!errors.message} {...register("message")} />
        {errors.message && <span className={err}>{errors.message.message}</span>}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-night w-full sm:w-auto">
          {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        {failed && (
          <p role="alert" className="mt-3 rounded-xl bg-bad/10 px-4 py-3 text-[15px] font-medium text-bad">
            {failed === "config" ? "The contact form isn’t connected yet." : "The message didn’t go through. Try again."} Or call{" "}
            <a href={`tel:${site.phoneTel}`} className="underline">{site.phoneShort}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
