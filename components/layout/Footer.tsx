import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Footer() {
  return (
    <footer className="bg-night text-mist">
      <div className="lane text-white/10" aria-hidden />
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-20">
        <div>
          <Logo size="lg" />
          <p className="mt-6 max-w-sm">Truckload freight out of Dayton, Ohio, since {site.founded}. Dispatch answers 24/7.</p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px]">
            <dt className="text-white/50">USDOT</dt><dd className="text-white">{site.usdot}</dd>
            <dt className="text-white/50">MC</dt><dd className="text-white">{site.mc.replace("MC-", "")}</dd>
          </dl>
        </div>
        <div>
          <h2 className="wide mb-4 text-[15px] font-bold text-white">Pages</h2>
          <ul className="grid gap-2.5">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="wide mb-4 text-[15px] font-bold text-white">Reach us</h2>
          <ul className="grid gap-2.5">
            <li><a href={`tel:${site.phoneTel}`} className="text-white hover:text-ice">{site.phone}</a></li>
            <li><a href={`mailto:${site.emailDispatch}`} className="break-all hover:text-white">{site.emailDispatch}</a></li>
            <li><a href={`mailto:${site.emailMain}`} className="break-all hover:text-white">{site.emailMain}</a></li>
            <li className="pt-2">{site.address.street}<br />{site.address.city}</li>
            <li className="pt-2">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white hover:text-ice">
                <InstagramIcon className="size-5" /> @{site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap justify-between gap-3 py-6 text-[14px]">
          <span>© {new Date().getFullYear()} 2M Trucking LLC</span>
          <span className="flex gap-5">
            <Link href="/privacy/" className="hover:text-white">Privacy</Link>
            <Link href="/cookie-policy/" className="hover:text-white">Cookies</Link>
            <Link href="/terms-of-service/" className="hover:text-white">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
