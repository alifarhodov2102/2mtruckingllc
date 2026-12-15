"use client";

import clsx from "clsx";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SteeringWheel } from "@/components/ui/icons";

/** Sticky Call / Apply bar on phones, shown after the user scrolls a little. */
export function MobileBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={clsx(
        "fixed inset-x-0 bottom-0 z-90 grid grid-cols-2 gap-2 border-t border-white/10 bg-navy-900/95 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-[110%]",
      )}
    >
      <a href={`tel:${site.phoneTel}`} className="btn btn-brand min-h-[46px] px-3 py-2 text-base">
        <Phone className="size-[1.1em]" aria-hidden /> Call
      </a>
      <Link href="/apply/" className="btn btn-accent min-h-[46px] px-3 py-2 text-base">
        <SteeringWheel className="size-[1.1em]" /> Apply
      </Link>
    </div>
  );
}
