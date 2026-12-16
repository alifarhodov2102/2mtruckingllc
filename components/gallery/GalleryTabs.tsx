"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { Gallery } from "./Gallery";
import { InstagramFeed } from "./InstagramFeed";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

const tabs = [
  { id: "photos", label: "Our photos" },
  { id: "instagram", label: "Instagram" },
] as const;
type Tab = (typeof tabs)[number]["id"];

export function GalleryTabs() {
  const [tab, setTab] = useState<Tab>("photos");

  // /gallery/#instagram opens the Instagram tab directly
  useEffect(() => {
    if (window.location.hash === "#instagram") setTab("instagram");
  }, []);
  const choose = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", t === "instagram" ? "#instagram" : window.location.pathname);
  };

  return (
    <>
      <div role="tablist" aria-label="Gallery" className="mb-10 grid grid-cols-2 gap-2 rounded-full bg-frost p-1.5 sm:inline-grid sm:w-[420px]">
        {tabs.map((t) => (
          <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => choose(t.id)}
            className={clsx("wide inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-full px-5 text-[16px] font-bold transition-colors",
              tab === t.id ? "bg-night text-white" : "text-night hover:bg-white/70")}>
            {t.id === "instagram" && <InstagramIcon className="size-[18px]" />}
            {t.label}
          </button>
        ))}
      </div>

      <div id="panel-photos" role="tabpanel" aria-labelledby="tab-photos" hidden={tab !== "photos"}>
        <Gallery />
      </div>
      <div id="panel-instagram" role="tabpanel" aria-labelledby="tab-instagram" hidden={tab !== "instagram"}>
        {tab === "instagram" && <InstagramFeed />}
      </div>
    </>
  );
}
