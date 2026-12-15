"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";

import { nav, site } from "@/lib/site";
import { SteeringWheel } from "@/components/ui/icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on navigation, Esc, or when resized to desktop
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Top bar */}
      <div className="hidden bg-navy-950 text-[0.9rem] text-[#a9b6cf] lg:block">
        <div className="container-x flex min-h-10 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phoneTel}`} className="inline-flex items-center gap-2 text-[#dbe3f2] hover:text-white">
              <Phone className="size-[15px] text-accent" aria-hidden /> {site.phone}
            </a>
            <a href={`mailto:${site.emailDispatch}`} className="hidden items-center gap-2 text-[#dbe3f2] hover:text-white lg:inline-flex">
              <Mail className="size-[15px] text-accent" aria-hidden /> {site.emailDispatch}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden items-center gap-2 lg:inline-flex">
              <Clock className="size-[15px] text-accent" aria-hidden /> Dispatch available 24/7
            </span>
            <span>USDOT {site.usdot} · {site.mc}</span>
          </div>
        </div>
      </div>

      {/* Main header — solid background (a backdrop-filter would trap the fixed mobile menu) */}
      <header
        className={clsx(
          "sticky top-0 z-[100] border-b border-white/5 bg-navy-900 transition-shadow",
          scrolled && "shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-5 lg:h-[72px]">
          <Logo />

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={clsx(
                      "relative block px-3.5 py-2.5 font-head text-[1.08rem] font-semibold tracking-[0.06em] uppercase transition-colors",
                      "after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-white hover:after:scale-x-100",
                      isActive(item.href) ? "text-white after:scale-x-100" : "text-[#d5deee]",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/apply/" className="btn btn-accent ml-3 min-h-11 px-5 py-2 text-base">
              <SteeringWheel className="size-[1.1em]" /> Drive With Us
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-[46px] place-items-center rounded-[10px] border border-white/20 text-white lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className={clsx(
            "fixed inset-x-0 top-16 bottom-0 z-[99] overflow-y-auto overscroll-contain bg-navy-900 px-4 pt-4 pb-8 transition duration-300 sm:px-6 lg:hidden",
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={clsx(
                    "block border-b border-white/10 px-1 py-4 font-head text-[1.35rem] font-semibold tracking-[0.06em] uppercase",
                    isActive(item.href) ? "text-accent" : "text-white",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/apply/" onClick={() => setOpen(false)} className="btn btn-accent mt-6 w-full min-h-[54px]">
            <SteeringWheel className="size-[1.1em]" /> Drive With Us
          </Link>
          <div className="mt-6 grid gap-3 text-white">
            <a href={`tel:${site.phoneTel}`} className="inline-flex items-center gap-2.5">
              <Phone className="size-5 text-accent" aria-hidden /> {site.phone}
            </a>
            <a href={`mailto:${site.emailDispatch}`} className="inline-flex items-center gap-2.5">
              <Mail className="size-5 text-accent" aria-hidden /> {site.emailDispatch}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
