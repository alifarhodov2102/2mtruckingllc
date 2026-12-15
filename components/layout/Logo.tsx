import Image from "next/image";
import Link from "next/link";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="2M Trucking LLC home" className="flex flex-none items-center gap-3 text-white">
      <Image
        src="/img/logo.png"
        alt=""
        width={240}
        height={240}
        priority
        className="size-[46px] rounded-full sm:size-[54px]"
      />
      <span className="font-head text-xl leading-none font-extrabold tracking-[0.06em] whitespace-nowrap uppercase italic sm:text-[1.45rem]">
        2M Trucking <small className="text-[0.8em] text-sky">LLC</small>
      </span>
    </Link>
  );
}
