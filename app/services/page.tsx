import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CardGrid, CtaBand, PageHero, Partners, howItWorks, services } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "Services — FTL, LTL & Dedicated Trucking",
  description: "Full truckload, LTL, dedicated trucking, route optimization, fleet management and real-time tracking from 2M Trucking LLC.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" crumb="Services" image="/img/fleet.jpg" text="A complete range of freight and trucking solutions designed around your business." />
      <section className="section-y">
        <div className="container-x">
          <Reveal><SectionHead center eyebrow="Key services" title="Freight solutions that deliver" /></Reveal>
          <CardGrid items={services} />
        </div>
      </section>
      <section className="section-y bg-soft">
        <div className="container-x">
          <Reveal><SectionHead center eyebrow="How it works" title="Simple from quote to delivery" /></Reveal>
          <CardGrid items={howItWorks} />
        </div>
      </section>
      <Partners soft={false} />
      <CtaBand />
    </>
  );
}
