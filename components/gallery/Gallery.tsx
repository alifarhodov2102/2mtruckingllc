"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { gallery, type GalleryItem } from "@/lib/site";

const filters = [
  { key: "all", label: "All" },
  { key: "photo", label: "Photos" },
  { key: "video", label: "Videos" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export function Gallery() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = gallery.filter((g) => filter === "all" || g.type === filter);

  // Native <dialog>: focus trap, Esc to close and backdrop for free
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      <div role="group" aria-label="Filter gallery" className="mb-8 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={clsx(
              "cursor-pointer rounded-full border px-5 py-2.5 font-head font-bold tracking-[0.08em] uppercase transition",
              filter === f.key ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
        <AnimatePresence mode="popLayout">
          {items.map((g) => (
            <motion.figure
              layout
              key={g.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-2xl bg-navy-900"
            >
              <button
                type="button"
                onClick={() => setActive(g)}
                aria-label={`Open ${g.type}: ${g.title}`}
                className="block w-full cursor-zoom-in"
              >
                <Image
                  src={`/img/gallery/${g.thumb}.jpg`}
                  alt={g.title}
                  width={1200}
                  height={900}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-85"
                />
                {g.type === "video" && (
                  <span className="absolute top-1/2 left-1/2 grid size-[68px] -translate-1/2 place-items-center rounded-full bg-accent text-white shadow-[0_0_0_10px_rgb(226_65_42/0.25)] transition group-hover:scale-110">
                    <Play className="ml-1 size-6 fill-current" aria-hidden />
                  </span>
                )}
              </button>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/90 to-transparent px-4.5 pt-10 pb-4 text-white">
                <strong className="block font-head text-xl tracking-wide">{g.title}</strong>
                <span className="text-[0.92rem] text-[#c9d3e6]">{g.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
        aria-label="Media viewer"
        className="m-auto w-[min(1100px,94vw)] overflow-visible rounded-2xl bg-black p-0 text-white backdrop:bg-[#040a16]/90"
      >
        {active && (
          <>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-2 right-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-card sm:-top-4 sm:-right-4"
            >
              <X className="size-5" />
            </button>
            {active.type === "video" ? (
              <video src={active.src} controls autoPlay playsInline className="max-h-[80vh] w-full rounded-t-2xl bg-black" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.src} alt={active.title} className="max-h-[80vh] w-full rounded-t-2xl bg-black object-contain" />
            )}
            <p className="px-4.5 pt-3 pb-4">{active.title} — {active.caption}</p>
          </>
        )}
      </dialog>
    </>
  );
}
