"use client";

import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { gallery } from "@/lib/site";
import { fetchMedia, fileUrl, type MediaItem } from "@/lib/media";

type Item = {
  key: string;
  type: "photo" | "video";
  src: string;        // full photo or video file
  thumb?: string;     // photo shown in the grid (videos show their first frame)
  title: string;
  caption?: string;
};

const filters = [
  { key: "all", label: "Everything" },
  { key: "photo", label: "Photos" },
  { key: "video", label: "Videos" },
] as const;

// Built-in photos that ship with the site
const builtIn: Item[] = gallery.map((g) => ({
  key: g.src,
  type: g.type,
  src: g.src,
  thumb: `/img/gallery/${g.thumb}.jpg`,
  title: g.title,
  caption: g.caption,
}));

const fromUpload = (m: MediaItem): Item => ({
  key: m.id,
  type: m.type,
  src: fileUrl(m),
  thumb: m.type === "photo" ? fileUrl(m) : undefined,
  title: m.title,
});

export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [uploaded, setUploaded] = useState<Item[]>([]);
  const [active, setActive] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Photos & videos the team uploaded at /admin/ — newest first, before the built-in ones
  useEffect(() => {
    const ctrl = new AbortController();
    fetchMedia(ctrl.signal).then((m) => setUploaded(m.map(fromUpload))).catch(() => {});
    return () => ctrl.abort();
  }, []);

  const items = useMemo(
    () => [...uploaded, ...builtIn].filter((g) => filter === "all" || g.type === filter),
    [uploaded, filter],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      <div role="group" aria-label="Show" className="mb-10 inline-flex rounded-full bg-frost p-1.5">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}
            className={clsx("wide min-h-11 touch-manipulation rounded-full px-5 text-[15px] font-semibold transition-colors", filter === f.key ? "bg-night text-white" : "text-night")}>
            {f.label}
          </button>
        ))}
      </div>

      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((g) => (
          <li key={g.key} className="mb-5 break-inside-avoid">
            <button type="button" onClick={() => setActive(g)} aria-label={`Open ${g.type}${g.title ? `: ${g.title}` : ""}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[22px] bg-frost text-left">
              {g.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={g.thumb} alt={g.title} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
              ) : (
                <video src={`${g.src}#t=0.5`} preload="metadata" muted playsInline className="pointer-events-none w-full" />
              )}
              {g.type === "video" && (
                <span className="absolute top-4 left-4 grid size-12 place-items-center rounded-full bg-ice text-night">
                  <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                </span>
              )}
            </button>
            {g.title && <p className="mt-3 font-semibold">{g.title}</p>}
            {g.caption && <p className="text-[15px] text-steel">{g.caption}</p>}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} onClose={() => setActive(null)} onClick={(e) => e.target === e.currentTarget && setActive(null)} aria-label="Viewer"
        className="m-auto w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-night/95">
        {active && (
          <>
            <button type="button" onClick={() => setActive(null)} aria-label="Close" className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white text-night">
              <X className="size-5" />
            </button>
            {active.type === "video" ? (
              <video src={active.src} controls autoPlay playsInline className="max-h-[78vh] w-full rounded-[18px] bg-black" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.src} alt={active.title} className="max-h-[78vh] w-full rounded-[18px] object-contain" />
            )}
            {(active.title || active.caption) && (
              <p className="mt-4 text-white">
                {active.title && <strong>{active.title}. </strong>}
                {active.caption && <span className="text-white/70">{active.caption}</span>}
              </p>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
