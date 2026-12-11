"use client";

import ContactMotion, { useContactScroll } from "./ContactMotion";
import ContactIcon from "./ContactIcon";

export default function Hero() {
  const scroll = useContactScroll();
  return <ContactMotion id="contact-introduction" aria-labelledby="contact-heading" className="relative isolate overflow-x-clip border-b border-[#DFEAF3] bg-[#E3F6FF]">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,#A8E2FF,transparent_70%)]" /><div data-contact-parallax className="absolute -top-52 -right-40 size-[40rem] rounded-full border border-[#B6DDEF]/35 p-16"><div className="size-full rounded-full border border-[#B6DDEF]/30 p-16"><div className="size-full rounded-full border border-[#B6DDEF]/25" /></div></div></div>
    <div className="container relative mx-auto grid min-w-0 items-center gap-6 px-4 pt-10 pb-9 sm:px-6 sm:pt-12 sm:pb-10 md:grid-cols-[1.2fr_0.8fr] md:gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 lg:py-14">
      <div className="relative z-10 min-w-0">
        <p data-contact-reveal className="mb-5 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#156F99]"><span className="h-px w-7 bg-[#00AEEF]" />Contact Zylo<span className="text-[#A1BECE]">/</span>Get in touch</p>
        <h1 id="contact-heading" className="font-[family-name:var(--contact-display)] text-[clamp(2.6rem,5.2vw,4.8rem)] font-semibold leading-[1.05] tracking-[-0.045em] [overflow-wrap:anywhere]"><span data-contact-word className="block">Good things start</span>{" "}<span data-contact-word className="block text-[#0086BA]">with a conversation.</span></h1>
        <p data-contact-reveal className="mt-6 max-w-xl text-sm leading-7 text-[#365F82] sm:text-base sm:leading-8">Tell us a little about your business and the challenge ahead. We’ll use that context to prepare a conversation tailored to you.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#contact-form" onClick={(event) => scroll(event, "contact-form")} className="group inline-flex min-h-12 max-w-full items-center gap-4 rounded-xl bg-[#00AEEF] px-5 py-3 text-sm font-semibold text-[#073667] transition-colors hover:bg-[#76D9FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAE] motion-reduce:transition-none"><span className="min-w-0 break-words">Start a conversation</span><ContactIcon type="arrow" className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></a>
          <a href="#contact-office" onClick={(event) => scroll(event, "contact-office")} className="inline-flex min-h-12 max-w-full items-center gap-3 rounded-xl border border-[#C8E0ED] bg-white/70 px-5 py-3 text-sm font-medium text-[#17508F] transition-colors hover:border-[#1686B6] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAE] motion-reduce:transition-none"><ContactIcon type="pin" className="size-4 shrink-0" /><span className="min-w-0 break-words">Find our office</span></a>
        </div>
      </div>
      <div data-contact-reveal className="pointer-events-none absolute right-0 bottom-6 w-36 opacity-30 sm:relative sm:right-auto sm:bottom-auto sm:mx-auto sm:w-full sm:max-w-[24rem] sm:opacity-100">
        <svg className="h-auto w-full" viewBox="0 0 400 300" fill="none" aria-hidden="true">
          <circle cx="200" cy="150" r="118" fill="white" fillOpacity="0.55" />
          <g data-contact-spin data-origin="200 150"><circle cx="200" cy="150" r="134" stroke="#00AEEF" strokeOpacity="0.8" strokeDasharray="2 11" /><circle cx="328" cy="110" r="4" fill="#42B6E2" /></g>
          <path data-contact-dash d="M111 101C209 101 175 212 289 212" stroke="#00AEEF" strokeWidth="3" strokeDasharray="3 13" />
          <g data-contact-float><path d="M55 57H198C210 57 218 65 218 77V139C218 151 210 159 198 159H122L93 182V159H55C43 159 35 151 35 139V77C35 65 43 57 55 57Z" fill="white" stroke="#C5E2F0" /><path d="M66 90H183M66 107H157M66 124H128" stroke="#17508F" strokeWidth="4" strokeLinecap="round" /><circle cx="186" cy="132" r="7" fill="#DDF5FF" /></g>
          <g data-contact-float><path d="M211 169H329C341 169 349 177 349 189V223C349 235 341 243 329 243H311V262L286 243H211C199 243 191 235 191 223V189C191 177 199 169 211 169Z" fill="#00AEEF" stroke="#0086BA" />{[243, 271, 299].map((cx) => <circle key={cx} data-contact-pulse cx={cx} cy="206" r="5" fill="#FFFFFF" />)}</g>
          <circle cx="64" cy="235" r="5" fill="#82C8E5" /><path d="M337 54v14m-7-7h14" stroke="#64B1D3" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="hidden text-center text-[10px] sm:block font-medium uppercase tracking-[0.13em] text-[#58768D]">Your ideas. Our next conversation.</p>
      </div>
    </div>
  </ContactMotion>;
}
