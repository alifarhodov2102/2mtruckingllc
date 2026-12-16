import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

/**
 * Live Instagram profile grid, served by Instagram itself (no API, no tokens).
 * It always shows the latest posts — whoever posts on @2mtruckingllc updates it.
 */
export function InstagramFeed() {
  return (
    <section className="border-b border-line py-16 md:py-24">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="display text-[clamp(32px,4.6vw,56px)] leading-none">Latest on Instagram</h2>
            <p className="mt-3 text-[18px] text-steel">New photos and videos from the road, straight from our account.</p>
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-night">
            <InstagramIcon className="size-5" /> Follow @{site.instagram.handle}
          </a>
        </div>

        {/* Height follows the width: ~170px profile header + a square 3-column grid */}
        <div className="mx-auto max-w-[720px] overflow-hidden rounded-[22px] border border-line bg-white [container-type:inline-size]">
          <iframe
            src={`https://www.instagram.com/${site.instagram.handle}/embed/`}
            title={`Instagram posts from @${site.instagram.handle}`}
            loading="lazy"
            scrolling="no"
            className="block h-[calc(180px+100cqw)] w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
