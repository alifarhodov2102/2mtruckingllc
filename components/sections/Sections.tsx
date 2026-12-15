import Image from "next/image";
import {
  ArrowRight, Boxes, Gauge, Headset, Map, Radar, Route, Send, ShieldCheck, Truck,
  type LucideIcon,
} from "lucide-react";

import { hiring, partners, site } from "@/lib/site";
import { ButtonLink, CheckList, SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ Page hero */
export function PageHero({ title, text, crumb, image }: { title: string; text: string; crumb: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-14 text-[#c9d3e6] md:py-24">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 to-navy-950/70" />
      <div className="container-x">
        <ol className="mb-3.5 flex gap-2 text-[0.95rem] text-[#8fa1c2]">
          <li><a href="/" className="text-[#c9d3e6] hover:underline">Home</a></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{crumb}</li>
        </ol>
        <h1 className="mb-2 text-[clamp(2.2rem,5.5vw,3.8rem)] font-extrabold text-white uppercase">{title}</h1>
        <p className="max-w-[620px] text-lg">{text}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Cards */
type CardData = { icon: LucideIcon; title: string; text: string };

export function CardGrid({ items }: { items: CardData[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, text }, i) => (
        <Reveal key={title} delay={(i % 3) * 0.06}>
          <article className="group h-full rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card md:p-8">
            <div className="mb-5 grid size-14 place-items-center rounded-xl bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white">
              <Icon className="size-7" aria-hidden />
            </div>
            <h3 className="mb-2 text-[clamp(1.3rem,2.2vw,1.6rem)]">{title}</h3>
            <p className="text-muted">{text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export const services: CardData[] = [
  { icon: Truck, title: "Full Truckload (FTL)", text: "Large-volume freight that fills a whole trailer. Faster transit, less handling and direct delivery — ideal for time-sensitive or high-volume loads." },
  { icon: Boxes, title: "Less Than Truckload (LTL)", text: "Smaller freight that doesn’t need a full trailer. Share the space, cut the cost, and still get dependable delivery and tracking." },
  { icon: Route, title: "Dedicated Trucking", text: "A truck and driver assigned to your business for consistent scheduling, higher reliability and logistics built around your lanes." },
  { icon: Map, title: "Route Optimization", text: "Smart route planning that reduces delays and fuel costs, keeping deliveries on time and on budget." },
  { icon: Gauge, title: "Fleet Management", text: "Real-time visibility, maintenance scheduling and performance insight for smoother transportation operations." },
  { icon: Radar, title: "Real-Time Tracking", text: "Full visibility from origin to destination, with updates from our dispatch team every step of the way." },
];

export const whyUs: CardData[] = [
  { icon: Headset, title: "24/7 Freight Support", text: "Immediate help for urgent shipping needs — anytime, anywhere." },
  { icon: Map, title: "Nationwide Coverage", text: "We run across the USA, connecting businesses and communities with reliable trucking." },
  { icon: ShieldCheck, title: "Safe & Secure Delivery", text: "Protecting your cargo is our mission, from pickup to drop-off." },
];

export const howItWorks: CardData[] = [
  { icon: Send, title: "1. Request a quote", text: "Tell us the lane, freight and timing — by phone or our online form." },
  { icon: Headset, title: "2. We dispatch", text: "Our dispatchers assign the right truck and driver and confirm pickup." },
  { icon: Radar, title: "3. Track & deliver", text: "Stay updated through delivery. Safe, on time, documents in order." },
];

/* ------------------------------------------------------------------ Media frame */
export function MediaFrame({ src, alt, big, small }: { src: string; alt: string; big: string; small: React.ReactNode }) {
  return (
    <div className="relative">
      <Image src={src} alt={alt} width={1280} height={960} sizes="(min-width: 900px) 50vw, 100vw" className="aspect-4/3 w-full rounded-[22px] object-cover shadow-card" />
      <div className="absolute bottom-3 left-3 flex items-center gap-3.5 rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-card sm:bottom-6 sm:-left-3 sm:px-5 sm:py-4">
        <strong className="font-head text-4xl leading-none text-accent">{big}</strong>
        <span className="text-[0.95rem] leading-tight text-[#c9d3e6]">{small}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Who we are */
export function WhoWeAre({ reverse }: { reverse?: boolean }) {
  return (
    <section className="section-y">
      <div className="container-x grid items-center gap-8 md:gap-16 lg:grid-cols-2">
        <Reveal className={reverse ? "lg:order-2" : ""}>
          <MediaFrame src="/img/about.jpg" alt="2M Trucking trucks parked side by side at sunrise" big="24/7" small={<>Dispatch<br />support</>} />
        </Reveal>
        <Reveal>
          <span className="eyebrow">Who we are</span>
          <h2 className="h-section mb-4">Moving freight, building trust</h2>
          <p className="mb-4 text-[clamp(1.1rem,1.6vw,1.25rem)]">
            Founded in {site.founded} and based in Dayton, Ohio, <strong>2M Trucking LLC</strong> brings fresh energy, high
            standards and a relentless commitment to reliability to American logistics.
          </p>
          <p className="mb-6">
            We specialize in full truckload, less-than-truckload and expedited freight across the United States. Backed by
            experienced dispatchers, dedicated drivers and a modern fleet, we deliver goods safely, on time and with care —
            with the responsive communication and honest pricing small businesses and shippers need.
          </p>
          <div className="mb-8">
            <CheckList cols items={["Reliable transportation", "Professional, experienced team", "Custom logistics solutions", "Nationwide freight coverage", "Live load tracking", "Dedicated customer support"]} />
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="brand">Work With Us <ArrowRight className="size-[1.1em]" /></ButtonLink>
            <ButtonLink href="/history/" variant="outline">Our Story</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Hiring */
export function Hiring() {
  const roles = [
    { tag: "CDL-A", title: "Company Driver", text: "Drive our trucks. We handle the equipment, fuel and maintenance — you handle the miles.", items: hiring.company, href: "/apply/?type=company", cta: "Apply as Company Driver", variant: "accent" as const, tagCls: "bg-accent/15 text-[#ff8a77]" },
    { tag: "Own your truck", title: "Owner Operator", text: "Bring your truck and grow your business with a carrier that keeps you loaded and supported.", items: hiring.owner, href: "/apply/?type=owner", cta: "Apply as Owner Operator", variant: "brand" as const, tagCls: "bg-brand/20 text-[#8fa9ff]" },
  ];
  return (
    <section id="drivers" className="section-y relative overflow-hidden bg-navy-900 text-[#c9d3e6]">
      <div aria-hidden className="pointer-events-none absolute -top-48 -right-48 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(35_80_230/0.35),transparent)]" />
      <div className="container-x relative">
        <Reveal>
          <SectionHead dark eyebrow="We’re hiring" title="Drive with 2M Trucking" text="Company drivers and owner operators — apply online in about 2 minutes. A recruiter will call you back." />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-[22px] border border-white/10 bg-navy-800 p-7 md:p-10">
                <span className={`mb-4 self-start rounded-full px-3 py-1 text-sm font-semibold tracking-[0.08em] uppercase ${r.tagCls}`}>{r.tag}</span>
                <h3 className="mb-2 text-[clamp(1.7rem,3vw,2.2rem)] text-white uppercase">{r.title}</h3>
                <p className="mb-5 text-[#a9b6cf]">{r.text}</p>
                <div className="mb-7"><CheckList dark items={r.items} /></div>
                <ButtonLink href={r.href} variant={r.variant} className="mt-auto self-stretch sm:self-start">
                  {r.cta} <ArrowRight className="size-[1.1em]" />
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Partners */
export function Partners({ soft = true }: { soft?: boolean }) {
  return (
    <section className={`section-y ${soft ? "bg-soft" : ""}`}>
      <div className="container-x">
        <Reveal><SectionHead center eyebrow="Trusted partners" title="We haul for leading names in logistics" /></Reveal>
        <Reveal>
          <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li key={p.file} className={`group grid h-[108px] place-items-center rounded-2xl border px-5 py-4 ${"dark" in p && p.dark ? "border-[#131a24] bg-[#131a24]" : "border-line bg-white"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/partners/${p.file}.png`} alt={p.name} loading="lazy" className="max-h-[58px] w-auto object-contain transition duration-300 [@media(hover:hover)]:opacity-75 [@media(hover:hover)]:grayscale group-hover:opacity-100 group-hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ CTA band */
export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-14 text-[#c9d3e6] md:py-24">
      <Image src="/img/tanker.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 to-navy-800/80" />
      <div className="container-x flex flex-wrap items-center justify-between gap-7">
        <div>
          <h2 className="h-section mb-1 text-white">
            Need freight moved? <br />
            Call <a href={`tel:${site.phoneTel}`} className="text-white hover:text-accent">{site.phoneShort}</a>
          </h2>
          <p className="text-lg">Our dispatch team picks up 24/7 — get capacity and a fast answer.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact/"><Send className="size-[1.1em]" /> Request a Quote</ButtonLink>
          <ButtonLink href="/apply/" variant="ghost">Drive With Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
