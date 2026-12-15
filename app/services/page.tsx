import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallBand, Heading, PageHead, Partners, ServiceList } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Services — FTL, LTL & Dedicated Trucking",
  description: "Full truckload, LTL, dedicated lanes and expedited freight from 2M Trucking LLC in Dayton, Ohio.",
  alternates: { canonical: "/services/" },
};

const steps = [
  ["Tell us the load", "Pickup, delivery, dates and freight. Call or send the form."],
  ["We assign a truck", "One dispatcher confirms the driver and the pickup window."],
  ["Track it to the dock", "Updates through delivery, paperwork in order."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Freight, handled" image="/img/fleet.jpg" text="Truckload and LTL freight across the United States, run by a dispatch team that answers around the clock.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-ice">Request a quote</Link>
        </div>
      </PageHead>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <Heading title="What we haul" text="Full truckload, LTL and expedited freight with our own trucks and drivers." />
            <Image src="/img/gallery/white-and-blue.jpg" alt="Two 2M Trucking Cascadias at a fuel stop" width={1200} height={900} className="aspect-[4/3] w-full rounded-[28px] object-cover" />
          </div>
          <ServiceList />
        </div>
      </section>
      <section className="bg-night py-20 text-white md:py-28">
        <div className="wrap">
          <Heading light title="How a load moves" />
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t border-white/20 pt-6">
                <span className="display text-[56px] leading-none text-ice">{i + 1}</span>
                <h3 className="wide mt-4 text-[20px] font-bold">{t}</h3>
                <p className="mt-2 text-white/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Partners />
      <CallBand />
    </>
  );
}
