import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Hiring, MediaFrame, PageHero } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "Our History",
  description: "The story of 2M Trucking LLC — founded in 2022 in Dayton, Ohio with a single truck and a big vision.",
  alternates: { canonical: "/history/" },
};

const milestones = [
  { year: "2022", title: "The beginning", text: "Founded in Dayton, OH with a single truck and a big vision. Focused on local deliveries and urgent load requests." },
  { year: "Today", title: "Expanding operations", text: "Serving more states. Long-term partnerships, more dispatchers and new drivers on board." },
  { year: "Next", title: "Looking forward", text: "New technology, better tracking and growing capacity — on our way to becoming a nationally trusted carrier brand." },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero title="Our History" crumb="History" image="/img/gallery/yard-night.jpg" text="From a single truck in Dayton, Ohio to a growing carrier trusted by shippers across multiple states." />
      <section className="section-y">
        <div className="container-x grid items-center gap-8 md:gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Our journey</span>
            <h2 className="h-section mb-4">Built on integrity</h2>
            <p className="mb-4 text-[clamp(1.1rem,1.6vw,1.25rem)]"><strong>2M Trucking LLC</strong> was founded in 2022 in Dayton, Ohio, by a team passionate about safe and reliable trucking.</p>
            <p className="mb-4">What started as a single-truck operation quickly grew into a dependable regional carrier. With dedication, clear communication and consistent delivery performance, we’ve built a reputation based on integrity.</p>
            <p>Our mission is simple: deliver freight on time, every time — while supporting our drivers and clients with honesty and care.</p>
          </Reveal>
          <Reveal>
            <MediaFrame src="/img/gallery/sunrise-run.jpg" alt="2M Trucking trucks on the road at sunrise" big="2022" small={<>Founded in<br />Dayton, OH</>} />
          </Reveal>
        </div>
      </section>
      <section className="section-y bg-soft">
        <div className="container-x max-w-[820px]">
          <Reveal><SectionHead eyebrow="Milestones" title="The road so far" /></Reveal>
          <ol className="relative grid gap-7 pl-9 before:absolute before:top-1.5 before:bottom-1.5 before:left-[11px] before:w-0.5 before:bg-line">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 0.08} className="relative before:absolute before:top-1 before:-left-9 before:size-6 before:rounded-full before:border-[5px] before:border-accent before:bg-white">
                  <span className="font-head text-[0.95rem] font-bold tracking-[0.12em] text-accent uppercase">{m.year}</span>
                  <h3 className="mt-1 mb-1.5 text-2xl">{m.title}</h3>
                  <p className="text-muted">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <Hiring />
    </>
  );
}
