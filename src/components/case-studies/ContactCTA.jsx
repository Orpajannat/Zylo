import Link from "next/link";
import { Arrow, containerClass, Eyebrow, Words } from "./CaseStudiesUI";

export default function ContactCTA({ displayClass }) {
  return (
    <section data-cs-cta aria-labelledby="case-studies-contact-heading" className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pb-36">
      <div className={`${containerClass} grid items-end gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-16`}>
        <div><div data-cs-reveal><Eyebrow>Your next chapter</Eyebrow></div><h2 id="case-studies-contact-heading" aria-label="Your challenge could be the next story." className={`${displayClass} mt-6 max-w-[850px] text-[clamp(40px,5.3vw,80px)] leading-[1.02] font-medium tracking-[-.055em]`}><Words text="Your challenge could be the next story." /></h2></div>
        <div data-cs-reveal className="pb-2"><p className="max-w-[420px] text-sm leading-[1.85] text-sky-950/75 sm:text-base">Bring us your disconnected data, reporting bottlenecks, or operational blind spots. Let’s explore what better could look like.</p><Link href="/contact#contact-form" className="group mt-6 inline-flex min-h-12 items-center gap-8 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 motion-reduce:transition-none">Start a conversation<Arrow className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link></div>
      </div>
    </section>
  );
}
