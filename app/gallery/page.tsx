import type { Metadata } from "next";
import { GalleryTabs } from "@/components/gallery/GalleryTabs";
import { PageHead } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Gallery — Our Trucks",
  description: "Photos and videos of 2M Trucking LLC trucks, plus our latest Instagram posts.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHead title="On the road" image="/img/gallery/blue-pam.jpg" text="Our trucks, the yard and a few miles of the job." />
      <section className="py-16 md:py-24">
        <div className="wrap"><GalleryTabs /></div>
      </section>
    </>
  );
}
