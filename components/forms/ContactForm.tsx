"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { contactSchema, contactToFields, options, sendForm, type ContactData, type ContactInput } from "@/lib/forms";
import { FormAlert, Honeypot, SelectField, SubmitButton, SuccessCard, TextArea, TextField, sendErrorMessage } from "./fields";

export function ContactForm() {
  const startedAt = useRef(Date.now());
  const [sendError, setSendError] = useState<unknown>(null);
  const [done, setDone] = useState(false);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { topic: "", phone: "", company: "", website: "" },
  });
  const quote = watch("topic") === "A freight quote";

  const onSubmit = async (data: ContactData) => {
    setSendError(null);
    try {
      await sendForm({ form: "contact", fields: contactToFields(data), website: data.website, startedAt: startedAt.current });
      setDone(true);
    } catch (err) {
      setSendError(err);
    }
  };

  return (
    <div className="h-full rounded-[22px] border border-line bg-white p-5 shadow-sm sm:p-8 md:p-11">
      {done ? (
        <SuccessCard title="Message sent!" text="Thank you. Our team will get back to you shortly." />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative">
          <h2 className="mb-1.5 text-[clamp(1.6rem,3vw,2.2rem)] uppercase">Send us a message</h2>
          <p className="mb-6 text-muted">Need a quote or have a question? Our team will get back to you shortly.</p>
          <div className="grid gap-4.5 sm:grid-cols-2">
            <SelectField name="topic" label="I need" required span options={options.topic} reg={register("topic")} error={errors.topic} />
            <TextField name="name" label="Your name" required autoComplete="name" reg={register("name")} error={errors.name} />
            <TextField name="company" label="Company" autoComplete="organization" reg={register("company")} error={errors.company} />
            <TextField name="email" label="Email" required type="email" autoComplete="email" reg={register("email")} error={errors.email} />
            <TextField name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" reg={register("phone")} error={errors.phone} />
            {quote && (
              <>
                <TextField name="pickup" label="Pickup (city, state)" placeholder="Dayton, OH" reg={register("pickup")} />
                <TextField name="delivery" label="Delivery (city, state)" placeholder="Atlanta, GA" reg={register("delivery")} />
              </>
            )}
            <TextArea name="message" label="Message" required maxLength={1500} placeholder="Freight type, weight, dates, questions…" reg={register("message")} error={errors.message} />
          </div>
          <Honeypot reg={register("website")} />
          <div className="mt-6">
            <SubmitButton pending={isSubmitting}>Send Message</SubmitButton>
            {sendError != null && <FormAlert kind="error">{sendErrorMessage(sendError)}</FormAlert>}
          </div>
        </form>
      )}
    </div>
  );
}
