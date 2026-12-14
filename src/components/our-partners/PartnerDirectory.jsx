"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories, partners } from "./partnersData";
import { containerClass, Eyebrow } from "./PartnersUI";

export default function PartnerDirectory({ displayClass }) {
  const [filter, setFilter] = useState("all");
  const root = useRef(null);
  const previousFilter = useRef(filter);
  const visible = filter === "all" ? partners : partners.filter((partner) => partner.category === filter);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current;
    const first = previousFilter.current === filter;
    previousFilter.current = filter;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(section.querySelectorAll("[data-op-partner-card]"), { y: 42, opacity: 0, scale: .96, rotationX: -6, transformPerspective: 1000, stagger: .055, duration: .75, ease: "power3.out", ...(first ? { scrollTrigger: { trigger: section.querySelector("[data-op-partner-grid]"), start: "top 92%", once: true } } : {}) });
    }, section);
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(frame); media.revert(); };
  }, [filter]);

  return <section ref={root} data-op-directory id="partner-directory" tabIndex={-1} aria-labelledby="partner-directory-heading" className="relative scroll-mt-28 pt-8 pb-16 outline-none sm:pt-12 sm:pb-24"><div className={containerClass}>
    <div data-op-reveal className="grid gap-5 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-16"><div><Eyebrow>Meet our partners</Eyebrow><h2 id="partner-directory-heading" className={`${displayClass} mt-5 text-[clamp(32px,4vw,58px)] leading-[1.04] font-medium tracking-[-.05em]`}>The right capabilities.<br /><span className="text-sky-600">Connected.</span></h2></div><p className="max-w-[400px] text-sm leading-[1.85] text-sky-950/70 lg:justify-self-end">Explore the people behind the platforms—and the strengths each brings to the bigger picture.</p></div>
    <div className="mt-8 border-b border-sky-200/80 pb-6 sm:mt-10"><div role="group" aria-label="Filter partners by capability" className="flex flex-wrap gap-2">{categories.map((category) => <button key={category.key} type="button" aria-pressed={filter === category.key} aria-controls="partner-results" onClick={() => setFilter(category.key)} className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none ${filter === category.key ? "border-sky-600 bg-sky-600 text-white" : "border-sky-200 bg-white/65 text-sky-800 backdrop-blur-sm hover:border-sky-500 hover:bg-white"}`}>{category.label}</button>)}</div></div>
    <div className="flex items-center justify-between gap-4 py-5"><p aria-live="polite" aria-atomic="true" className="text-[11px] font-medium text-sky-800/70">{visible.length} {visible.length === 1 ? "partner" : "partners"}{filter === "all" ? " in our ecosystem" : ` · ${categories.find((category) => category.key === filter).label}`}</p><span className="text-[9px] font-medium tracking-[.12em] text-sky-700/60 uppercase" aria-hidden="true">Better together</span></div>
    <div id="partner-results" data-op-partner-grid className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">{visible.map((partner) => <article key={partner.key} data-op-partner-card data-partner={partner.key} aria-labelledby={`partner-${partner.key}-heading`} className="group relative flex min-h-[265px] min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/95 bg-white/85 p-6 shadow-[0_16px_55px_-35px_rgba(3,105,161,0.28)] backdrop-blur-md transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_22px_60px_-30px_rgba(3,105,161,0.3)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"><div className="flex items-center justify-between gap-3"><span className="text-[8px] font-semibold tracking-[.12em] text-sky-700 uppercase">{partner.focus}</span><span className="size-1.5 shrink-0 rounded-full bg-sky-300 transition-colors group-hover:bg-sky-500" aria-hidden="true" /></div><div className="relative my-7 h-16 w-full max-w-[210px]"><Image src={partner.image} alt="" fill sizes="210px" className="object-contain object-left" /></div><div className="border-t border-sky-100 pt-5"><h3 id={`partner-${partner.key}-heading`} className={`${displayClass} text-xl font-medium tracking-[-.025em]`}>{partner.name}</h3><p className="mt-2 max-w-[360px] text-[13px] leading-[1.8] text-sky-950/70">{partner.description}</p></div></article>)}</div>
  </div></section>;
}
