import Link from "next/link";
import { Arrow, containerClass, Eyebrow, Words } from "./PartnersUI";

export default function ContactCTA({ displayClass }) {
  return <section data-op-cta aria-labelledby="partner-contact-heading" className="relative isolate overflow-hidden bg-[#eaf7f3] py-16 sm:py-24 lg:py-28"><div data-op-closing-rings aria-hidden="true" className="pointer-events-none absolute -right-52 -bottom-80 -z-10 size-[750px] rounded-full border border-teal-300/20 shadow-[0_0_0_65px_#5eead40b,0_0_0_130px_#5eead408]" /><div className={`${containerClass} grid items-center gap-9 lg:grid-cols-[1.15fr_.85fr] lg:gap-16`}>
    <div><div data-op-reveal><Eyebrow>Let’s build together</Eyebrow></div><h2 id="partner-contact-heading" aria-label="Bring your strengths. Build what’s next." className={`${displayClass} mt-6 max-w-[800px] text-[clamp(38px,5.1vw,76px)] leading-[1.07] font-medium tracking-[-.05em]`}><Words text="Bring your strengths. Build what’s next." /></h2></div>
    <div data-op-contact-card className="rounded-[22px] border border-white bg-white/95 p-6 shadow-[0_20px_55px_-40px_#0f766e50] sm:p-8"><span className="mb-5 grid size-12 place-items-center rounded-xl bg-teal-50 text-teal-700"><Arrow className="size-6 -rotate-45" /></span><p className="max-w-[420px] text-sm leading-[1.9] text-slate-600 sm:text-base">Looking for a technology partner, a delivery collaborator, or a new perspective on your next project? Let’s start with a conversation.</p><Link data-op-button href="/contact?interest=Partnership#contact-form" className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-lg bg-[#0b293e] px-5 py-3 text-sm font-semibold text-white hover:bg-sky-900">Let’s work together<Arrow className="size-4 shrink-0" /></Link></div>
  </div></section>;
}
