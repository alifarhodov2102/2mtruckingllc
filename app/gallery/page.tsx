import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/Gallery";
import { Hiring, PageHero } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "Gallery — Our Trucks & Team",
  description: "Photos and videos of 2M Trucking LLC trucks, team and day-to-day operations on the road.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" crumb="Gallery" image="/img/gallery/blue-pam.jpg" text="A look at our trucks, team and day-to-day operations on the road." />
      <section className="section-y">
        <div className="container-x"><Gallery /></div>
      </section>
      <Hiring />
    </>
  );
}
