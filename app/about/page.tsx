import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Stats } from "@/components/sections/Stats";
import { CardGrid, CtaBand, PageHero, Partners, WhoWeAre, whyUs } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about 2M Trucking LLC — a Dayton, Ohio trucking company delivering FTL, LTL and expedited freight safely and on time across the USA.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" crumb="About" image="/img/about.jpg" text="A young carrier with high standards — moving freight and building trust one mile at a time." />
      <WhoWeAre reverse />
      <Stats />
      <section className="section-y bg-soft">
        <div className="container-x">
          <Reveal><SectionHead center eyebrow="Why shippers choose us" title="Always ready for your shipping needs" text="Our team makes sure your freight reaches its destination safely and on schedule." /></Reveal>
          <CardGrid items={whyUs} />
        </div>
      </section>
      <Partners soft={false} />
      <CtaBand />
    </>
  );
}
