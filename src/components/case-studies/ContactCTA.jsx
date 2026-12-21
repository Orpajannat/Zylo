import Link from "next/link";
import { Arrow, containerClass, Eyebrow, Words } from "./CaseStudiesUI";

export default function ContactCTA({ displayClass }) {
  return <section data-cs-cta data-cs-dark aria-labelledby="case-studies-contact-heading" className="relative isolate overflow-hidden bg-[#102f45] py-16 text-white sm:py-24 lg:py-28">
    <div data-cs-cta-rings aria-hidden="true" className="pointer-events-none absolute -top-44 -right-44 -z-10 size-[650px] rounded-full border border-sky-300/15 shadow-[0_0_0_70px_#7dd3fc06,0_0_0_140px_#7dd3fc04]" />
    <div className={`${containerClass} grid items-center gap-9 lg:grid-cols-[1.15fr_.85fr] lg:gap-16`}><div><div data-cs-reveal><Eyebrow light>Your next chapter</Eyebrow></div><h2 id="case-studies-contact-heading" aria-label="Your challenge could be the next story." className={`${displayClass} mt-6 max-w-[850px] text-[clamp(38px,5.3vw,80px)] leading-[1.07] font-medium tracking-[-.055em]`}><Words text="Your challenge could be the next story." /></h2></div>
      <div data-cs-contact-card className="rounded-[22px] border border-white/15 bg-white/5 p-6 sm:p-8"><span className="mb-5 grid size-12 place-items-center rounded-xl bg-sky-300/10 text-sky-200"><Arrow className="size-6 -rotate-45" /></span><p className="max-w-[420px] text-sm leading-[1.9] text-slate-300 sm:text-base">Bring us your disconnected data, reporting bottlenecks, or operational blind spots. Let’s explore what better could look like.</p><Link data-cs-button href="/contact#contact-form" className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-lg bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-sky-200">Start a conversation<Arrow className="size-4 shrink-0" /></Link></div>
    </div>
  </section>;
}
