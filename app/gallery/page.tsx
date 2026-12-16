import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Gallery } from "@/components/gallery/Gallery";
import { PageHead } from "@/components/sections/blocks";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export const metadata: Metadata = {
  title: "Gallery — Our Trucks",
  description: "Photos and videos of 2M Trucking LLC trucks and everyday life on the road.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHead title="On the road" image="/img/gallery/blue-pam.jpg" text="Our trucks, the yard and a few miles of the job.">
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-line-light mt-8">
          <InstagramIcon className="size-5" /> Follow @{site.instagram.handle}
        </a>
      </PageHead>
      <section className="py-16 md:py-24"><div className="wrap"><Gallery /></div></section>
    </>
  );
}
