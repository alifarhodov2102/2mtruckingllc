import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PageHero } from "./Sections";

export function LegalPage({ title, text, updated, children }: { title: string; text: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} crumb={title} image="/img/fleet.jpg" text={text} />
      <section className="section-y">
        <div className="container-x">
          <article className="max-w-[820px] [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[clamp(1.4rem,2.4vw,1.8rem)] [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-xl [&_li]:mb-1.5 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-brand">
            <p className="text-[0.95rem] text-muted">Last updated: {updated}</p>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

export function LegalContact() {
  return (
    <ul>
      <li>2M TRUCKING LLC</li>
      <li>USDOT Number: {site.usdot}</li>
      <li>MC Number: {site.mc}</li>
      <li>{site.address.street}, {site.address.city}</li>
      <li>Phone: <a href={`tel:${site.phoneTel}`}>{site.phone}</a></li>
      <li>Email: <a href={`mailto:${site.emailDispatch}`}>{site.emailDispatch}</a>, <a href={`mailto:${site.emailMain}`}>{site.emailMain}</a></li>
    </ul>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="rounded-r-[10px] border-l-4 border-accent bg-soft px-4.5 py-4">{children}</p>;
}
