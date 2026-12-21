import Link from "next/link";
import { Arrow, containerClass, Eyebrow, Words } from "./BlogUI";

export default function ContactCTA({ displayClass }) {
  return <section data-bl-cta aria-labelledby="blog-contact-heading" className="relative isolate overflow-hidden bg-[#0b293e] py-16 text-white sm:py-24 lg:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -top-52 -right-48 -z-10 size-[700px] rounded-full border border-sky-300/15 shadow-[0_0_0_70px_#7dd3fc06,0_0_0_140px_#7dd3fc04]" />
    <div className={`${containerClass} grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-16`}><div><div data-bl-reveal><Eyebrow light>From insight to action</Eyebrow></div><h2 id="blog-contact-heading" aria-label="Good ideas deserve a next step." className={`${displayClass} mt-6 max-w-[800px] text-[clamp(38px,5.1vw,76px)] leading-[1.07] font-medium tracking-[-.05em]`}><Words text="Good ideas deserve a next step." /></h2></div><div data-bl-reveal className="pb-2"><p className="max-w-[420px] text-sm leading-[1.9] text-slate-300 sm:text-base">Have a question behind the article, or a challenge in your business? Let’s explore how the right technology could help.</p><Link data-bl-button href="/contact#contact-form" className="mt-7 inline-flex min-h-12 items-center gap-6 rounded-lg bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-sky-200">Talk to our team<Arrow className="size-4 shrink-0" /></Link></div></div>
  </section>;
}
