"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname.startsWith(href);

  return (
    <header className={clsx("sticky top-0 z-50 bg-night text-white transition-shadow", scrolled && "shadow-[0_1px_0_rgb(255_255_255/0.06),0_12px_30px_-18px_rgb(0_0_0/0.8)]")}>
      <div className="wrap flex h-[68px] items-center justify-between gap-3 lg:h-[76px]">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined}
                  className={clsx("wide rounded-full px-4 py-2 text-[15px] font-semibold transition-colors", active(n.href) ? "bg-white/10 text-white" : "text-white/75 hover:text-white")}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${site.phoneTel}`} className="wide hidden items-center gap-2 px-3 text-[15px] font-semibold text-white/85 hover:text-white xl:inline-flex">
            <Phone className="size-4 text-ice" aria-hidden /> {site.phoneShort}
          </a>
          <Link href="/apply/" className="btn btn-ice min-h-11 px-4 text-[15px] sm:px-5"><span className="sm:hidden">Apply</span><span className="max-sm:hidden">Apply to drive</span></Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 touch-manipulation place-items-center rounded-full border border-white/15 lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="menu" className={clsx("fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-night px-5 pt-4 pb-10 transition-opacity duration-200 lg:hidden", open ? "visible opacity-100" : "invisible opacity-0")}>
        <ul className="border-t border-white/10">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-white/10">
              <Link href={n.href} onClick={() => setOpen(false)} className={clsx("display block py-5 text-[28px]", active(n.href) ? "text-ice" : "text-white")}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={`tel:${site.phoneTel}`} className="btn btn-line-light mt-8 w-full"><Phone className="size-5" aria-hidden /> Call {site.phoneShort}</a>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-line-light mt-3 w-full"><InstagramIcon className="size-5" /> @{site.instagram.handle}</a>
        <p className="mt-6 text-[15px] text-mist">Dispatch answers 24/7.</p>
      </div>
    </header>
  );
}
