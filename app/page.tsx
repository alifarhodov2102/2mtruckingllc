import Image from "next/image";
import { Clock, IdCard, Send, ShieldCheck } from "lucide-react";

import { site } from "@/lib/site";
import { ButtonLink, SectionHead } from "@/components/ui/primitives";
import { SteeringWheel } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Stats } from "@/components/sections/Stats";
import { CardGrid, CtaBand, Hiring, Partners, WhoWeAre, services } from "@/components/sections/Sections";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[min(88vh,760px)] items-center overflow-hidden bg-navy-900 py-20 text-[#dfe6f3] md:py-32">
        <Image src="/img/hero.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[60%_60%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-950/80 to-navy-950/90 md:bg-linear-to-r md:from-navy-950/95 md:via-navy-950/80 md:to-navy-950/30" />
        <div className="container-x">
          <div className="max-w-[720px]">
            <span className="eyebrow">Dayton, Ohio · Nationwide</span>
            <h1 className="h-display mb-4 text-white">
              Reliable trucking <span className="text-accent">you can trust</span>
            </h1>
            <p className="mb-8 max-w-[560px] text-[clamp(1.1rem,1.8vw,1.3rem)] text-[#c9d3e6]">
              Efficient, safe and on-time freight for your business — full truckload, LTL and dedicated lanes across the USA.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact/"><Send className="size-[1.1em]" /> Get a Quote</ButtonLink>
              <ButtonLink href="/apply/" variant="ghost"><SteeringWheel className="size-[1.1em]" /> Drive With Us</ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-7 font-medium text-[#e7ecf6]">
              <li className="inline-flex items-center gap-2.5"><Clock className="size-5 text-accent" aria-hidden />24/7 dispatch</li>
              <li className="inline-flex items-center gap-2.5"><ShieldCheck className="size-5 text-accent" aria-hidden />USDOT {site.usdot}</li>
              <li className="inline-flex items-center gap-2.5"><IdCard className="size-5 text-accent" aria-hidden />{site.mc}</li>
            </ul>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section-y">
        <div className="container-x">
          <Reveal>
            <SectionHead center eyebrow="What we do" title="Complete logistics for your business" text="Freight and trucking solutions focused on safe, reliable and cost-effective transport." />
          </Reveal>
          <CardGrid items={services} />
        </div>
      </section>

      <WhoWeAre />
      <Hiring />
      <Partners />
      <CtaBand />
    </>
  );
}
