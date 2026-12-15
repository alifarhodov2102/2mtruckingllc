import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { CheckList } from "@/components/ui/primitives";
import { PageHero } from "@/components/sections/Sections";
import { DriverApplicationForm } from "@/components/forms/DriverApplicationForm";

export const metadata: Metadata = {
  title: "Apply to Drive — Company Drivers & Owner Operators",
  description: "Apply online to drive with 2M Trucking LLC. Company driver and owner operator positions — 2-minute application, a recruiter calls you back.",
  alternates: { canonical: "/apply/" },
};

const steps = [
  ["Send the form", "Takes about 2 minutes."],
  ["We call you", "A recruiter reviews your info and reaches out."],
  ["Get on the road", "Paperwork, orientation and your first load."],
];

export default function ApplyPage() {
  return (
    <>
      <PageHero title="Drive With 2M Trucking" crumb="Apply to Drive" image="/img/driver.jpg" text="Company drivers and owner operators — fill out the short form below and a recruiter will call you back." />
      <section className="section-y bg-soft">
        <div className="container-x grid items-start gap-6 md:gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div id="apply"><DriverApplicationForm /></div>
          <aside className="grid gap-4 lg:sticky lg:top-24">
            <div className="rounded-[22px] bg-navy-900 p-6.5 text-[#c9d3e6]">
              <h3 className="mb-4 text-2xl text-white uppercase">What happens next</h3>
              <ol className="grid gap-4.5">
                {steps.map(([t, d], i) => (
                  <li key={t} className="relative pl-12">
                    <span className="absolute top-0 left-0 grid size-8 place-items-center rounded-full bg-accent font-head font-bold text-white">{i + 1}</span>
                    <strong className="block text-white">{t}</strong>
                    <span className="text-[0.95rem]">{d}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[22px] border border-line bg-white p-6.5">
              <h3 className="mb-4 text-2xl uppercase">Have these ready</h3>
              <CheckList items={["Valid CDL", "DOT medical card", "Recent MVR", "Truck docs (owner operators)"]} />
            </div>
            <div className="rounded-[22px] bg-navy-900 p-6.5 text-[#c9d3e6]">
              <h3 className="mb-4 text-2xl text-white uppercase">Prefer to talk?</h3>
              <ul className="grid gap-3.5 font-medium">
                <li><a href={`tel:${site.phoneTel}`} className="flex items-center gap-3 hover:text-white"><Phone className="size-5 text-accent" aria-hidden />{site.phone}</a></li>
                <li><a href={`mailto:${site.emailDispatch}`} className="flex items-center gap-3 break-all hover:text-white"><Mail className="size-5 flex-none text-accent" aria-hidden />{site.emailDispatch}</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
