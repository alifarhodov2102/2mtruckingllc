import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHead } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call 2M Trucking LLC at (234) 446-0822 — dispatch answers 24/7 — or send us your load for a quote.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const rows: [string, React.ReactNode][] = [
    ["Dispatch, 24/7", <a key="p" href={`tel:${site.phoneTel}`} className="hover:underline">{site.phone}</a>],
    ["Email", <span key="e" className="grid"><a href={`mailto:${site.emailDispatch}`} className="break-all hover:underline">{site.emailDispatch}</a><a href={`mailto:${site.emailMain}`} className="break-all hover:underline">{site.emailMain}</a></span>],
    ["Office", <span key="o">{site.address.street}<br />{site.address.city}</span>],
  ];
  return (
    <>
      <PageHead title="Get a quote" image="/img/gallery/yard-night.jpg" text="Send the lane and the freight, or call dispatch. We answer day and night." />
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
          <div>
            <h2 className="display mb-8 text-[clamp(30px,4vw,44px)] leading-none">Send your load</h2>
            <ContactForm />
          </div>
          <aside>
            <dl className="border-t border-night/15">
              {rows.map(([k, v]) => (
                <div key={k} className="border-b border-night/15 py-5">
                  <dt className="text-[14px] text-steel">{k}</dt>
                  <dd className="wide mt-1 text-[18px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-steel">Looking to drive? <Link href="/apply/" className="font-semibold text-night underline">Apply here</Link> instead.</p>
          </aside>
        </div>
      </section>
      <iframe title="2M Trucking LLC office on Google Maps" src="https://www.google.com/maps?q=333+Leo+St+%23201,+Dayton,+OH+45404&output=embed"
        loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[380px] w-full border-0 grayscale" />
    </>
  );
}
