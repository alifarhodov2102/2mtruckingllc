import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, Phone } from "lucide-react";
import { hiring, partners, site } from "@/lib/site";

/* ------------------------------------------------------------ Page head (inner pages) */
export function PageHead({ title, text, image, children }: { title: ReactNode; text: ReactNode; image?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-60" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/90 to-night/40" />
        </>
      )}
      <div className="wrap py-16 md:py-24">
        <h1 className="display max-w-[16ch] text-[clamp(40px,7vw,84px)] leading-[0.95]">{title}</h1>
        <p className="mt-6 max-w-[56ch] text-[18px] text-white/75 md:text-[20px]">{text}</p>
        {children}
      </div>
      <div className="lane text-white/15" aria-hidden />
    </section>
  );
}

/* ------------------------------------------------------------ Section heading */
export function Heading({ title, text, light }: { title: ReactNode; text?: ReactNode; light?: boolean }) {
  return (
    <div className="mb-10 max-w-[680px] md:mb-14">
      <h2 className={`display text-[clamp(32px,4.6vw,56px)] leading-[1] ${light ? "text-white" : "text-night"}`}>{title}</h2>
      {text && <p className={`mt-4 text-[18px] ${light ? "text-white/70" : "text-steel"}`}>{text}</p>}
    </div>
  );
}

function Ticks({ items, light }: { items: readonly string[]; light?: boolean }) {
  return (
    <ul className="grid gap-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className={`mt-[3px] grid size-5 flex-none place-items-center rounded-full ${light ? "bg-ice text-night" : "bg-night text-white"}`}>
            <Check className="size-3" strokeWidth={3.5} aria-hidden />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------ Driver roles */
export function DriverRoles() {
  const roles = [
    { title: "Company driver", text: "You drive, we cover the truck, fuel and maintenance.", img: "/img/driver.jpg", alt: "2M Trucking Cascadia at the yard", items: hiring.company, href: "/apply/?type=company", cta: "Apply as company driver" },
    { title: "Owner operator", text: "Keep your truck busy under our authority, with dispatch behind you.", img: "/img/gallery/blue-pam.jpg", alt: "Blue Cascadia pulling a dry van", items: hiring.owner, href: "/apply/?type=owner", cta: "Apply as owner operator" },
  ];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="wrap">
        <Heading title="Two ways to drive with us" text="Pick the one that fits. Either way, the application is your name and phone number — a recruiter calls you back." />
        <div className="grid gap-6 lg:grid-cols-2">
          {roles.map((r) => (
            <article key={r.title} className="flex flex-col overflow-hidden rounded-[28px] bg-frost">
              <Image src={r.img} alt={r.alt} width={1280} height={720} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-7 md:p-10">
                <h3 className="display text-[32px] leading-none md:text-[40px]">{r.title}</h3>
                <p className="mt-3 mb-7 text-steel">{r.text}</p>
                <Ticks items={r.items} />
                <Link href={r.href} className="btn btn-night mt-9 self-start max-sm:w-full">{r.cta}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Services list */
export const services = [
  { name: "Full truckload", text: "One shipper, one trailer, straight to the dock." },
  { name: "Less than truckload", text: "Smaller freight that shares the trailer and the cost." },
  { name: "Dedicated lanes", text: "A truck and driver assigned to your recurring routes." },
  { name: "Expedited", text: "Time-critical freight, moved without delay." },
  { name: "Route planning", text: "Lanes planned around fuel, hours of service and docks." },
  { name: "Load tracking", text: "Updates from dispatch from pickup to delivery." },
];

export function ServiceList({ dark }: { dark?: boolean }) {
  return (
    <dl className={`border-t ${dark ? "border-white/15" : "border-night/15"}`}>
      {services.map((s) => (
        <div key={s.name} className={`grid gap-1 border-b py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-6 ${dark ? "border-white/15" : "border-night/15"}`}>
          <dt className={`wide text-[19px] font-bold ${dark ? "text-white" : "text-night"}`}>{s.name}</dt>
          <dd className={dark ? "text-white/70" : "text-steel"}>{s.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------ Partners */
export function Partners() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="wrap">
        <p className="wide mb-8 text-center text-[17px] font-semibold text-steel">We haul freight for</p>
        <ul className="grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {partners.map((p) => (
            <li key={p.file} className="flex h-16 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/partners/${p.file}.png`} alt={p.name} loading="lazy"
                className={`max-h-12 w-auto max-w-[150px] object-contain opacity-80 grayscale ${"dark" in p && p.dark ? "invert" : ""}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Call band */
export function CallBand() {
  return (
    <section className="bg-ice text-night">
      <div className="wrap py-16 md:py-20">
        <div>
          <p className="text-[18px] font-medium">Dispatch answers day and night.</p>
          <a href={`tel:${site.phoneTel}`} className="display mt-2 block text-[clamp(34px,9.4vw,128px)] leading-[0.95] whitespace-nowrap hover:underline">
            {site.phoneShort}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`tel:${site.phoneTel}`} className="btn btn-night"><Phone className="size-5" aria-hidden /> Call dispatch</a>
          <Link href="/contact/" className="btn btn-line-dark">Request a quote</Link>
        </div>
      </div>
    </section>
  );
}
