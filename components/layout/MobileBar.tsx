"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Phone-only bottom bar: Call + Apply, shown once the hero is scrolled past. */
export function MobileBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const onApply = pathname.startsWith("/apply");
  if (pathname.startsWith("/admin")) return null;

  return (
    <div className={clsx(
      "fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-night/95 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-[0_-1px_0_rgb(255_255_255/0.08)] backdrop-blur transition-transform duration-300 md:hidden",
      show ? "translate-y-0" : "translate-y-full",
    )}>
      <a href={`tel:${site.phoneTel}`} className="btn btn-line-light min-h-12 flex-1"><Phone className="size-5" aria-hidden /> Call</a>
      {!onApply && <Link href="/apply/" className="btn btn-ice min-h-12 flex-1">Apply to drive</Link>}
    </div>
  );
}
