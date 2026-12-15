"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Truck } from "lucide-react";

import { driverSchema, driverToFields, options, sendForm, type DriverData, type DriverInput } from "@/lib/forms";
import { SteeringWheel } from "@/components/ui/icons";
import {
  ErrorText, FormAlert, FormSection, Honeypot, Pills, SelectField, SubmitButton, SuccessCard, TextArea, TextField, sendErrorMessage,
} from "./fields";

const tiles = [
  { value: "Company Driver", desc: "Drive our trucks — CDL-A required", Icon: SteeringWheel },
  { value: "Owner Operator", desc: "Bring your own truck and lease on", Icon: Truck },
] as const;

export function DriverApplicationForm() {
  const startedAt = useRef(Date.now());
  const [sendError, setSendError] = useState<unknown>(null);
  const [doneName, setDoneName] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<DriverInput, unknown, DriverData>({
    resolver: zodResolver(driverSchema),
    mode: "onTouched",
    defaultValues: { email: "", notes: "", website: "" },
  });

  const position = watch("position");
  const owner = position === "Owner Operator";

  // /apply/?type=company | owner → preselect position
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t === "company") setValue("position", "Company Driver");
    if (t === "owner" || t === "owner-operator") setValue("position", "Owner Operator");
  }, [setValue]);

  const onSubmit = async (data: DriverData) => {
    setSendError(null);
    try {
      await sendForm({ form: "driver_application", fields: driverToFields(data), website: data.website, startedAt: startedAt.current });
      setDoneName(data.fullName.split(/\s+/)[0] ?? "");
      requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } catch (err) {
      setSendError(err);
    }
  };

  const hasErrors = submitCount > 0 && Object.keys(errors).length > 0;

  return (
    <div ref={cardRef} className="rounded-[22px] border border-line bg-white p-5 shadow-sm sm:p-8 md:p-11">
      {doneName !== null ? (
        <SuccessCard
          title="Application received!"
          text={`${doneName ? `Thanks, ${doneName}. ` : "Thank you. "}A 2M Trucking recruiter will contact you soon.`}
        />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative">
          <FormSection num={1} title="Position">
            <div role="radiogroup" aria-label="Position" className="grid gap-3.5 sm:grid-cols-2">
              {tiles.map(({ value, desc, Icon }) => (
                <label key={value} className="relative cursor-pointer">
                  <input type="radio" value={value} className="peer absolute opacity-0" {...register("position")} />
                  <span
                    className={clsx(
                      "flex h-full items-start gap-3.5 rounded-2xl border-2 bg-white p-4.5 transition",
                      "peer-checked:border-accent peer-checked:bg-[#fff6f4] peer-checked:shadow-[0_0_0_4px_rgb(226_65_42/0.12)]",
                      "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand",
                      errors.position ? "border-accent" : "border-[#d4dae5] hover:border-[#b4bdcc]",
                    )}
                  >
                    <span className={clsx("grid size-[46px] flex-none place-items-center rounded-[10px] transition", position === value ? "bg-accent text-white" : "bg-soft text-ink")}>
                      <Icon className="size-6" />
                    </span>
                    <span>
                      <strong className="block font-head text-[1.3rem] leading-tight text-ink uppercase">{value}</strong>
                      <small className="mt-1 block text-[0.92rem] leading-snug text-muted">{desc}</small>
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-2"><ErrorText error={errors.position} id="position-err" /></div>
          </FormSection>

          <FormSection num={2} title="Your contact info">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <TextField name="fullName" label="Full name" required autoComplete="name" placeholder="John Smith" reg={register("fullName")} error={errors.fullName} />
              <TextField name="phone" label="Phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 123-4567" reg={register("phone")} error={errors.phone} />
              <TextField name="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" reg={register("email")} error={errors.email} />
              <TextField name="location" label="City, State" required autoComplete="address-level2" placeholder="Dayton, OH" reg={register("location")} error={errors.location} />
              <Pills label="Best way to reach you" options={options.contactMethod} reg={register("contactMethod")} />
            </div>
          </FormSection>

          <FormSection num={3} title="Experience">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <SelectField name="cdlClass" label="CDL class" required options={options.cdlClass} reg={register("cdlClass")} error={errors.cdlClass} />
              <SelectField name="experience" label="Driving experience" required options={options.experience} reg={register("experience")} error={errors.experience} />
              <SelectField name="violations" label="Accidents / violations (last 3 years)" required options={options.violations} reg={register("violations")} error={errors.violations} />
              <SelectField name="start" label="When can you start?" required options={options.start} reg={register("start")} error={errors.start} />
              <Pills label="Endorsements" options={options.endorsements} reg={register("endorsements")} />
              <Pills label="Equipment experience" options={options.equipment} reg={register("equipment")} />
              <Pills label="Preferred route" options={options.route} reg={register("route")} />
            </div>
          </FormSection>

          <AnimatePresence initial={false}>
            {owner && (
              <motion.div key="owner" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <FormSection num={4} title="Your truck">
                  <div className="grid gap-4.5 sm:grid-cols-2">
                    <TextField name="truck" label="Truck year, make & model" required placeholder="2021 Freightliner Cascadia" reg={register("truck")} error={errors.truck} />
                    <SelectField name="trucksCount" label="How many trucks?" required options={options.trucksCount} reg={register("trucksCount")} error={errors.trucksCount} />
                    <SelectField name="trailer" label="Trailer" required options={options.trailer} reg={register("trailer")} error={errors.trailer} />
                    <SelectField name="authority" label="Operating authority" required options={options.authority} reg={register("authority")} error={errors.authority} />
                  </div>
                </FormSection>
              </motion.div>
            )}
          </AnimatePresence>

          <FormSection num={owner ? 5 : 4} title="Anything else?">
            <div className="grid gap-4.5 sm:grid-cols-2">
              <TextArea name="notes" label="Notes for our recruiter" maxLength={1000} placeholder="Home time preference, questions, anything we should know…" reg={register("notes")} error={errors.notes} />
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
                  <input type="checkbox" className="mt-0.5 size-5 flex-none accent-accent" {...register("consent")} />
                  <span>
                    I agree that 2M Trucking LLC may contact me by phone, text or email about this application.{" "}
                    <Link href="/privacy/" target="_blank" className="text-brand underline">Privacy Policy</Link>
                  </span>
                </label>
                <ErrorText error={errors.consent} id="consent-err" />
              </div>
            </div>
          </FormSection>

          <Honeypot reg={register("website")} />

          <div className="mt-7 border-t border-line pt-7">
            <SubmitButton pending={isSubmitting}>Submit Application</SubmitButton>
            <p className="mt-3 text-center text-sm text-muted">
              Please don’t include your SSN or license number — we’ll collect documents securely later.
            </p>
            {hasErrors && <FormAlert kind="error">Please fix the highlighted fields.</FormAlert>}
            {sendError != null && <FormAlert kind="error">{sendErrorMessage(sendError)}</FormAlert>}
          </div>
        </form>
      )}
    </div>
  );
}
