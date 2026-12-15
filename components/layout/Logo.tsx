import Image from "next/image";
import Link from "next/link";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" aria-label="2M Trucking LLC — home" className="flex flex-none items-center gap-3 text-white">
      <Image src="/img/logo.png" alt="" width={240} height={240} priority={!lg} className={lg ? "size-16" : "size-11 sm:size-12"} />
      <span className={`display leading-none whitespace-nowrap ${lg ? "text-[28px]" : "text-[19px] sm:text-[21px]"}`}>
        2M Trucking <span className={lg ? "text-ice" : "text-ice max-sm:hidden"}>LLC</span>
      </span>
    </Link>
  );
}
