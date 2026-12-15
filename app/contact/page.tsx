import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/Sections";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact 2M Trucking LLC in Dayton, Ohio. Call (234) 446-0822 — dispatch available 24/7 — or send us a message for a freight quote.",
  alternates: { canonical: "/contact/" },
};

const cards = [
  { Icon: Phone, title: "Call us", body: <a href={`tel:${site.phoneTel}`} className="hover:text-brand">{site.phone}</a> },
  { Icon: Mail, title: "Email", body: <><a href={`mailto:${site.emailDispatch}`} className="hover:text-brand">{site.emailDispatch}</a><br /><a href={`mailto:${site.emailMain}`} className="hover:text-brand">{site.emailMain}</a></> },
  { Icon: MapPin, title: "Office", body: <>{site.address.street}<br />{site.address.city}</> },
  { Icon: Clock, title: "Dispatch", body: <>Available 24/7<br />365 days a year</> },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" crumb="Contact" image="/img/gallery/together.jpg" text="Questions, quotes or partnerships — our team is here 24/7." />
      <section className="section-y">
        <div className="container-x">
          <div className="mb-10 grid gap-4 sm:grid-cols-2 md:mb-14 xl:grid-cols-4">
            {cards.map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <div className="flex h-full gap-4 rounded-2xl border border-line bg-white p-5.5 xl:flex-col">
                  <div className="grid size-12 flex-none place-items-center rounded-xl bg-accent text-white"><Icon className="size-5" aria-hidden /></div>
                  <div>
                    <h3 className="mb-1 text-lg uppercase">{title}</h3>
                    <p className="text-[0.98rem] [overflow-wrap:anywhere]">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid gap-6 md:gap-10 lg:grid-cols-[1.15fr_1fr]">
            <Reveal><ContactForm /></Reveal>
            <Reveal className="min-h-[360px]">
              <iframe
                title="2M Trucking LLC office on Google Maps"
                src="https://www.google.com/maps?q=333+Leo+St+%23201,+Dayton,+OH+45404&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full min-h-[360px] rounded-[22px] border-0 bg-soft"
              />
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section-y bg-navy-900 text-[#c9d3e6]">
        <div className="container-x flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="eyebrow">Drivers</span>
            <h2 className="h-section mb-2 text-white">Looking for a driving job?</h2>
            <p>Company drivers and owner operators can apply online in about 2 minutes.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/apply/?type=company">Company Driver <ArrowRight className="size-[1.1em]" /></ButtonLink>
            <ButtonLink href="/apply/?type=owner" variant="brand">Owner Operator <ArrowRight className="size-[1.1em]" /></ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
