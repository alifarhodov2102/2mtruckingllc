import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { DriverRoles } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Apply to Drive — Company Drivers & Owner Operators",
  description: "Apply to drive with 2M Trucking LLC in under a minute. Company driver and owner operator positions out of Dayton, Ohio.",
  alternates: { canonical: "/apply/" },
};

const next = [
  ["You send the form", "Your name and phone number. Takes under a minute."],
  ["A recruiter calls you", "We talk about lanes, home time and pay."],
  ["You get on the road", "Paperwork, orientation and your first load."],
];

export default function ApplyPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Image src="/img/driver.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-night/80 to-night lg:bg-linear-to-r lg:from-night lg:via-night/90 lg:to-night/40" />
        <div className="wrap grid items-start gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-24">
          <div>
            <h1 className="display text-[clamp(44px,7.6vw,92px)] leading-[0.92]">Apply in under a minute</h1>
            <p className="mt-6 max-w-[46ch] text-[18px] text-white/75 md:text-[20px]">
              Company drivers and owner operators. No long forms, no documents yet — just tell us how to reach you.
            </p>
            <ol className="mt-10 hidden gap-6 lg:grid">
              {next.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[40px_1fr] gap-4">
                  <span className="display grid size-10 place-items-center rounded-full border border-white/20 text-[17px]">{i + 1}</span>
                  <span><strong className="wide block text-[17px]">{t}</strong><span className="text-white/65">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-night-2/90 p-5 backdrop-blur-md sm:p-8">
            <ApplyForm tone="dark" readUrl />
            <a href={`tel:${site.phoneTel}`} className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 font-semibold text-white/85 hover:text-white">
              <Phone className="size-5 text-ice" aria-hidden /> Rather talk? {site.phoneShort}
            </a>
          </div>
        </div>
        <div className="lane text-white/15" aria-hidden />
      </section>

      <section className="bg-frost py-16 lg:hidden">
        <div className="wrap">
          <h2 className="display mb-8 text-[32px] leading-none">What happens next</h2>
          <ol className="grid gap-6">
            {next.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[40px_1fr] gap-4">
                <span className="display grid size-10 place-items-center rounded-full bg-night text-[17px] text-white">{i + 1}</span>
                <span><strong className="wide block text-[17px]">{t}</strong><span className="text-steel">{d}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DriverRoles />
    </>
  );
}
