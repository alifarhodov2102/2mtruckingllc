import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PageHead } from "./blocks";

export function LegalPage({ title, text, updated, children }: { title: string; text: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHead title={title} text={text} />
      <section className="py-16 md:py-20">
        <article className="wrap max-w-[760px] text-steel [&_a]:text-night [&_a]:underline [&_h2]:[font-variation-settings:'wdth'_118] [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-[22px] [&_h2]:font-bold [&_h2]:text-night [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-bold [&_h3]:text-night [&_li]:mb-1.5 [&_p]:mb-4 [&_strong]:text-night [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
          <p className="text-[15px]">Last updated {updated}</p>
          {children}
        </article>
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
  return <p className="rounded-2xl bg-frost px-5 py-4 text-night">{children}</p>;
}
