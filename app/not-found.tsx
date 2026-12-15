import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="section-y grid min-h-[60vh] place-items-center text-center">
      <div className="container-x">
        <div className="font-head text-[clamp(6rem,20vw,12rem)] leading-none font-extrabold text-accent">404</div>
        <h1 className="mb-3 text-[clamp(1.8rem,4vw,2.6rem)] uppercase">Wrong exit, driver</h1>
        <p className="mb-6">The page you’re looking for doesn’t exist or was moved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact/" variant="outline">Contact Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
