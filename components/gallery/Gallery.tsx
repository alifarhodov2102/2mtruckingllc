"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { gallery, type GalleryItem } from "@/lib/site";

const filters = [
  { key: "all", label: "Everything" },
  { key: "photo", label: "Photos" },
  { key: "video", label: "Videos" },
] as const;

export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = gallery.filter((g) => filter === "all" || g.type === filter);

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
          <li key={g.src} className="mb-5 break-inside-avoid">
            <button type="button" onClick={() => setActive(g)} aria-label={`Open ${g.type}: ${g.title}`} className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[22px] text-left">
              <Image src={`/img/gallery/${g.thumb}.jpg`} alt={g.title} width={1200} height={900} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
              {g.type === "video" && (
                <span className="absolute top-4 left-4 grid size-12 place-items-center rounded-full bg-ice text-night">
                  <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                </span>
              )}
            </button>
            <p className="mt-3 font-semibold">{g.title}</p>
            <p className="text-[15px] text-steel">{g.caption}</p>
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
            <p className="mt-4 text-white"><strong>{active.title}.</strong> <span className="text-white/70">{active.caption}</span></p>
          </>
        )}
      </dialog>
    </>
  );
}
