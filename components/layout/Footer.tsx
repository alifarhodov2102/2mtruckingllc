import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

const company = [
  ["/about/", "About Us"],
  ["/services/", "Services"],
  ["/history/", "Our History"],
  ["/gallery/", "Gallery"],
  ["/contact/", "Contact"],
] as const;

const drivers = [
  ["/apply/?type=company", "Company Driver — Apply"],
  ["/apply/?type=owner", "Owner Operator — Apply"],
  ["/gallery/", "Our Trucks"],
] as const;

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xl tracking-[0.1em] text-white uppercase">{children}</h2>;
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-[0.98rem] text-[#94a3bf]">
      <div className="container-x grid gap-9 py-12 sm:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="mb-5 flex items-center gap-4">
            <Image src="/img/logo-footer.png" alt="" width={320} height={320} className="size-20 rounded-full" />
            <span className="font-head text-[1.7rem] leading-none font-extrabold tracking-[0.06em] text-white uppercase italic">
              2M Trucking <small className="text-[0.8em] text-sky">LLC</small>
            </span>
          </div>
          <p>
            Trucking company based in Dayton, Ohio. Full truckload, LTL and dedicated freight across the USA — safe, on
            time, with honest communication.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {[`USDOT ${site.usdot}`, site.mc].map((t) => (
              <li key={t} className="rounded-md border border-white/15 px-3 py-1.5 text-sm font-semibold tracking-wide text-[#dfe6f3]">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Company</Heading>
          <ul className="grid gap-2.5">
            {company.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-[#c4cfe3] hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Drivers</Heading>
          <ul className="grid gap-2.5">
            {drivers.map(([href, label]) => (
              <li key={label}>
                <Link href={href} className="text-[#c4cfe3] hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Get in Touch</Heading>
          <ul className="grid gap-3.5 font-medium text-[#c4cfe3]">
            <li><a href={`tel:${site.phoneTel}`} className="flex items-center gap-3 hover:text-white"><Phone className="size-5 flex-none text-accent" aria-hidden />{site.phone}</a></li>
            <li><a href={`mailto:${site.emailDispatch}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-5 flex-none text-accent" aria-hidden />{site.emailDispatch}</a></li>
            <li><a href={`mailto:${site.emailMain}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-5 flex-none text-accent" aria-hidden />{site.emailMain}</a></li>
            <li className="flex items-center gap-3"><MapPin className="size-5 flex-none text-accent" aria-hidden />{site.address.street}, {site.address.city}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-sm">
        <div className="container-x flex flex-wrap justify-between gap-2.5">
          <span>© {new Date().getFullYear()} 2M Trucking LLC. All rights reserved.</span>
          <span>
            <Link href="/privacy/" className="hover:text-white">Privacy</Link> ·{" "}
            <Link href="/cookie-policy/" className="hover:text-white">Cookies</Link> ·{" "}
            <Link href="/terms-of-service/" className="hover:text-white">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
