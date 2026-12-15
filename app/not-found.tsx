import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-night text-white">
      <div className="wrap grid min-h-[70vh] content-center py-20">
        <p className="display text-[clamp(90px,22vw,220px)] leading-none text-ice">404</p>
        <h1 className="display mt-4 text-[clamp(30px,4vw,48px)]">Wrong exit</h1>
        <p className="mt-3 max-w-md text-white/70">This page doesn’t exist or was moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-ice">Go home</Link>
          <Link href="/apply/" className="btn btn-line-light">Apply to drive</Link>
        </div>
      </div>
      <div className="lane text-white/15" aria-hidden />
    </section>
  );
}
