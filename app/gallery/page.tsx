import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/Gallery";
import { InstagramFeed } from "@/components/gallery/InstagramFeed";
import { PageHead } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Gallery — Our Trucks",
  description: "Photos and videos of 2M Trucking LLC trucks and everyday life on the road.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHead title="On the road" image="/img/gallery/blue-pam.jpg" text="Our trucks, the yard and a few miles of the job." />
      <InstagramFeed />
      <section className="py-16 md:py-24">
        <div className="wrap">
          <h2 className="display mb-8 text-[clamp(32px,4.6vw,56px)] leading-none">From the yard</h2>
          <Gallery />
        </div>
      </section>
    </>
  );
}
