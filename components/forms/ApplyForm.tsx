"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Check, LoaderCircle, Phone } from "lucide-react";

import { EXPERIENCE, ROLES, applySchema, applyToFields, sendForm, type ApplyData, type ApplyInput } from "@/lib/forms";
import { site } from "@/lib/site";
import { phoneInputProps } from "@/lib/phone";

const roleText: Record<(typeof ROLES)[number], { title: string; hint: string }> = {
  "Company Driver": { title: "Company driver", hint: "Drive our truck" },
  "Owner Operator": { title: "Owner operator", hint: "Bring your truck" },
};

/**
 * Short driver application: role, name, phone, optional experience.
 * `tone="dark"` for the hero / dark sections, `tone="light"` on white.
 */
export function ApplyForm({ tone = "light", readUrl = false }: { tone?: "light" | "dark"; readUrl?: boolean }) {
  const dark = tone === "dark";
  const startedAt = useRef(Date.now());
  const [sent, setSent] = useState<string | null>(null);
  const [failed, setFailed] = useState<"config" | "send" | null>(null);

  const { register, control, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<ApplyInput, unknown, ApplyData>({
    resolver: zodResolver(applySchema),
    defaultValues: { name: "", phone: "", experience: "", website: "" },
  });

  const phoneReg = register("phone");

  // /apply/?type=company | owner preselects the role
  useEffect(() => {
    if (!readUrl) return;
    const t = new URLSearchParams(window.location.search).get("type");
    if (t === "company") setValue("role", "Company Driver");
    if (t === "owner") setValue("role", "Owner Operator");
  }, [readUrl, setValue]);

  const onSubmit = async (d: ApplyData) => {
    setFailed(null);
    try {
      await sendForm({ form: "driver_application", fields: applyToFields(d), website: d.website, startedAt: startedAt.current });
      setSent(d.name.split(/\s+/)[0] ?? "");
    } catch (e) {
      setFailed(e instanceof Error && e.message === "not-configured" ? "config" : "send");
    }
  };

  const label = clsx("mb-2 block text-[15px] font-semibold", dark ? "text-white" : "text-night");
  const err = clsx("mt-2 block text-[15px] font-medium", dark ? "text-[#ff9a92]" : "text-bad");

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent !== null ? (
        <motion.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center" role="status">
          <span className={clsx("mx-auto mb-5 grid size-16 place-items-center rounded-full", dark ? "bg-ice text-night" : "bg-night text-white")}>
            <Check className="size-8" strokeWidth={3} aria-hidden />
          </span>
          <p className={clsx("display text-3xl", dark ? "text-white" : "text-night")}>Application sent</p>
          <p className={clsx("mx-auto mt-3 max-w-sm", dark ? "text-mist" : "text-steel")}>
            {sent ? `Thanks, ${sent}. ` : ""}A recruiter will call you soon.
          </p>
        </motion.div>
      ) : (
        <motion.form key="form" exit={{ opacity: 0, y: -8 }} onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5">
          {/* Role — two big tap targets */}
          <Controller
            control={control}
            name="role"
            render={({ field }) => (
              <fieldset>
                <legend className={label}>I am a</legend>
                <div role="radiogroup" aria-label="I am a" className="grid grid-cols-2 gap-2.5">
                  {ROLES.map((r) => {
                    const on = field.value === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => field.onChange(r)}
                        className={clsx(
                          "relative flex min-h-[72px] touch-manipulation flex-col items-start justify-center rounded-2xl border-2 px-4 py-3 text-left transition-colors",
                          dark
                            ? on ? "border-ice bg-ice text-night" : "border-white/15 bg-white/[0.04] text-white active:bg-white/10"
                            : on ? "border-night bg-night text-white" : "border-line bg-white text-night active:bg-frost",
                          errors.role && !on && (dark ? "border-[#ff9a92]/70" : "border-bad/60"),
                        )}
                      >
                        <span className="wide text-[16px] leading-tight font-bold sm:text-[17px]">{roleText[r].title}</span>
                        <span className={clsx("mt-0.5 text-[14px]", on ? "opacity-75" : dark ? "text-mist" : "text-steel")}>{roleText[r].hint}</span>
                        {on && <Check className="absolute top-3 right-3 size-5" strokeWidth={3} aria-hidden />}
                      </button>
                    );
                  })}
                </div>
                {errors.role && <span className={err}>{errors.role.message}</span>}
              </fieldset>
            )}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${tone}-name`} className={label}>Name</label>
              <input id={`${tone}-name`} autoComplete="name" placeholder="John Smith" aria-invalid={!!errors.name}
                className={clsx(dark ? "field-dark" : "field", !dark && (errors.name ? "border-bad" : "border-line"))} {...register("name")} />
              {errors.name && <span className={err}>{errors.name.message}</span>}
            </div>
            <div>
              <label htmlFor={`${tone}-phone`} className={label}>Phone</label>
              <input id={`${tone}-phone`} aria-invalid={!!errors.phone}
                className={clsx(dark ? "field-dark" : "field", !dark && (errors.phone ? "border-bad" : "border-line"))}
                {...phoneReg} {...phoneInputProps(phoneReg.onChange)} />
              {errors.phone && <span className={err}>{errors.phone.message}</span>}
            </div>
          </div>

          {/* Experience — optional, one tap */}
          <Controller
            control={control}
            name="experience"
            render={({ field }) => (
              <fieldset>
                <legend className={label}>
                  Years with a CDL <span className={clsx("font-normal", dark ? "text-mist" : "text-steel")}>(optional)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE.map((x) => {
                    const on = field.value === x;
                    return (
                      <button key={x} type="button" aria-pressed={on} onClick={() => field.onChange(on ? "" : x)}
                        className={clsx(
                          "min-h-11 touch-manipulation rounded-full border px-4 text-[15px] font-medium transition-colors",
                          dark
                            ? on ? "border-ice bg-ice text-night" : "border-white/15 text-white active:bg-white/10"
                            : on ? "border-night bg-night text-white" : "border-line text-night active:bg-frost",
                        )}>
                        {x}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          />

          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>

          <div>
            <button type="submit" disabled={isSubmitting} className={clsx("btn w-full text-[17px]", dark ? "btn-ice" : "btn-night")}>
              {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
              {isSubmitting ? "Sending…" : "Send application"}
            </button>
            <p className={clsx("mt-3 text-center text-[13px] leading-snug", dark ? "text-mist" : "text-steel")}>
              By sending, you agree we may call or text you about driving with 2M Trucking.
            </p>
            {failed && (
              <p role="alert" className={clsx("mt-3 rounded-xl px-4 py-3 text-[15px] font-medium", dark ? "bg-[#ff9a92]/15 text-[#ffc2bd]" : "bg-bad/10 text-bad")}>
                {failed === "config" ? "Online applications aren’t connected yet." : "The application didn’t go through. Check your connection and try again."}{" "}
                Or call <a href={`tel:${site.phoneTel}`} className="inline-flex items-center gap-1 underline"><Phone className="size-4" aria-hidden />{site.phoneShort}</a>.
              </p>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
