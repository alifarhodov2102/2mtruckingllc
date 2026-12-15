import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { CallBand, Heading, PageHead, Partners } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "About Us",
  description: "2M Trucking LLC started in 2022 in Dayton, Ohio with one truck. Here’s who we are and where we’re headed.",
  alternates: { canonical: "/about/" },
};

const road = [
  ["2022", "One truck, Dayton, Ohio", "We started with a single truck, local runs and the urgent loads nobody else wanted."],
  ["Today", "More trucks, more states", "Long-term partners, more dispatchers and new drivers joining every season."],
  ["Next", "A carrier people ask for by name", "Better tracking, more capacity and the same phone that always gets answered."],
];

export default function AboutPage() {
  return (
    <>
      <PageHead title="Started with one truck" image="/img/about.jpg" text={`2M Trucking LLC was founded in ${site.founded} in Dayton, Ohio, by people who wanted to run freight the honest way.`} />
      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-[60ch] text-[18px] text-steel">
            <Heading title="Who we are" />
            <p>We haul full truckload, LTL and expedited freight across the United States with our own trucks and drivers.</p>
            <p className="mt-4">Small businesses and big brokers get the same thing from us: a dispatcher who calls back, honest pricing and freight delivered on time.</p>
            <p className="mt-4">Drivers get respect, steady miles and a team that answers the phone at any hour.</p>
          </div>
          <Image src="/img/gallery/together.jpg" alt="Two 2M Trucking trucks parked together at night" width={1200} height={675} className="aspect-[4/3] w-full rounded-[28px] object-cover" />
        </div>
      </section>
      <section id="history" className="bg-night py-20 text-white md:py-28">
        <div className="wrap">
          <Heading light title="The road so far" />
          <ol className="grid gap-10 md:grid-cols-3">
            {road.map(([y, t, d]) => (
              <li key={y} className="border-t-4 border-dashed border-white/25 pt-6">
                <span className="display text-[44px] leading-none text-ice">{y}</span>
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
