"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

type Post = { code: string; type: "video" | "photo"; image: string };

const feedUrl = site.formEndpoint ? `${site.formEndpoint.replace(/\/+$/, "")}/instagram` : "";
const profileEmbed = `https://www.instagram.com/${site.instagram.handle}/embed/`;

/**
 * Latest public posts of @2mtruckingllc. No API or token: our Cloudflare Worker reads the public
 * profile and returns post codes. Tapping a post opens Instagram's own player inside the site.
 * If the Worker can't load posts, Instagram's profile widget is shown instead.
 */
export function InstagramFeed() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [failed, setFailed] = useState(!feedUrl);
  const [active, setActive] = useState<Post | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!feedUrl) return;
    const ctrl = new AbortController();
    fetch(feedUrl, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d: { ok?: boolean; posts?: Post[] }) => (d.ok && d.posts?.length ? setPosts(d.posts) : setFailed(true)))
      .catch((e) => e?.name !== "AbortError" && setFailed(true));
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[46ch] text-[18px] text-steel">New photos and videos from the road, straight from our Instagram.</p>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-night">
          <InstagramIcon className="size-5" /> Follow @{site.instagram.handle}
        </a>
      </div>

      {failed ? (
        <div className="mx-auto max-w-[720px] overflow-hidden rounded-[22px] border border-line bg-white [container-type:inline-size]">
          <iframe src={profileEmbed} title={`Instagram posts from @${site.instagram.handle}`} loading="lazy" scrolling="no" className="block h-[calc(180px+100cqw)] w-full border-0" />
        </div>
      ) : posts === null ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" aria-hidden>
          {Array.from({ length: 8 }).map((_, i) => <li key={i} className="aspect-[4/5] animate-pulse rounded-[18px] bg-frost" />)}
        </ul>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {posts.map((p) => (
            <li key={p.code}>
              <button type="button" onClick={() => setActive(p)} aria-label={`Play Instagram ${p.type}`}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[18px] bg-frost">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                {p.type === "video" && (
                  <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-ice text-night shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-1 size-6 fill-current" aria-hidden />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog ref={dialog} onClose={() => setActive(null)} onClick={(e) => e.target === e.currentTarget && setActive(null)} aria-label="Instagram post"
        className="m-auto w-[min(420px,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-night/95">
        {active && (
          <>
            <button type="button" onClick={() => setActive(null)} aria-label="Close" className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white text-night">
              <X className="size-5" />
            </button>
            <iframe
              key={active.code}
              src={`https://www.instagram.com/p/${active.code}/embed/`}
              title="Instagram post"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="block h-[min(760px,82vh)] w-full rounded-[18px] border-0 bg-white"
            />
          </>
        )}
      </dialog>
    </div>
  );
}
