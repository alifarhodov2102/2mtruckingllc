import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

import { gallery, site } from "@/lib/site";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { CallBand, DriverRoles, Heading, Partners, ServiceList } from "@/components/sections/blocks";
import { HeroTitle } from "@/components/sections/HeroTitle";

const facts = [
  ["On the road since", String(site.founded)],
  ["Home base", "Dayton, Ohio"],
  ["USDOT", site.usdot],
  ["MC", site.mc.replace("MC-", "")],
];

export default function Home() {
  const strip = gallery.filter((g) => g.type === "photo").slice(0, 6);
  return (
    <>
      {/* ---------- Hero: headline + the application itself ---------- */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Image src="/img/hero.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[70%_50%] opacity-70" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-night/70 via-night/85 to-night lg:bg-linear-to-r lg:from-night lg:via-night/85 lg:to-night/30" />

        <div className="wrap grid items-center gap-10 pt-14 pb-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-24 lg:pb-24">
          <div>
            <HeroTitle />
            <p className="mt-7 max-w-[50ch] text-[18px] text-white/75 md:text-[20px]">
              2M Trucking is a Dayton, Ohio carrier hauling for Amazon Relay, J.B. Hunt, TQL and C.H. Robinson.
              We’re hiring company drivers and owner operators.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={`tel:${site.phoneTel}`} className="inline-flex items-center gap-2 font-semibold text-white hover:text-ice">
                <Phone className="size-5 text-ice" aria-hidden /> {site.phoneShort}
              </a>
              <Link href="/contact/" className="inline-flex items-center gap-1 font-semibold text-white/80 hover:text-white">
                Shipping freight? Get a quote <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div id="apply" className="rounded-[28px] border border-white/10 bg-night-2/90 p-5 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-8">
            <p className="display mb-1 text-[26px] leading-tight">Apply in a minute</p>
            <p className="mb-6 text-[15px] text-mist">Name and phone — that’s it. We call you back.</p>
            <ApplyForm tone="dark" />
          </div>
        </div>

        <div className="lane lane-move text-white/25" aria-hidden />
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] text-mist">{k}</dt>
                <dd className="wide mt-1 text-[20px] font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <DriverRoles />

      {/* ---------- Shippers ---------- */}
      <section className="bg-frost py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <Heading title="Freight, handled" text="Full truckload, LTL and dedicated lanes across the United States. You get one dispatcher, straight answers and a truck that shows up." />
            <div className="flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-night">Request a quote</Link>
              <Link href="/services/" className="btn btn-line-dark">All services</Link>
            </div>
          </div>
          <ServiceList />
        </div>
      </section>

      {/* ---------- Photo strip ---------- */}
      <section className="overflow-hidden bg-white pt-20 md:pt-28">
        <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-[clamp(32px,4.6vw,56px)] leading-none">Our trucks</h2>
          <Link href="/gallery/" className="inline-flex items-center gap-1 font-semibold hover:underline">Photos and videos <ArrowUpRight className="size-4" aria-hidden /></Link>
        </div>
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 scroll-px-5 sm:scroll-px-8 xl:px-[calc((100vw_-_1240px)/2_+_2rem)] xl:scroll-px-[calc((100vw_-_1240px)/2_+_2rem)]">
          {strip.map((g) => (
            <li key={g.thumb} className="w-[78vw] max-w-[420px] flex-none snap-start">
              <Image src={`/img/gallery/${g.thumb}.jpg`} alt={g.title} width={1200} height={900} sizes="420px" className="aspect-[4/3] w-full rounded-[22px] object-cover" />
              <p className="mt-3 font-semibold">{g.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <Partners />
      <CallBand />
    </>
  );
}
