"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories, partners } from "./partnersData";
import { containerClass, Eyebrow, Words } from "./PartnersUI";
const accents={data:"bg-sky-50 text-sky-700",cloud:"bg-teal-50 text-teal-700",business:"bg-[#f5edf3] text-[#714b67]",experience:"bg-amber-50 text-amber-800"};

export default function PartnerDirectory({ displayClass, filter, onFilterChange, query, onQueryChange, onReset, paused }) {
  const root=useRef(null),previous=useRef(null),searchId=useId();
  const search=query.trim().toLowerCase();
  const visible=partners.filter(partner=>(filter==="all"||partner.category===filter)&&`${partner.name} ${partner.description} ${partner.focus} ${categories.find(category=>category.key===partner.category).label}`.toLowerCase().includes(search));
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const signature=`${filter}:${query}`;
    const prior=previous.current;
    const initial=prior===null||(prior.signature===signature&&prior.paused===paused);
    const changed=prior?.signature!==signature;
    previous.current={signature,paused};
    if(paused||(!initial&&!changed))return;
    const section=root.current,media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      section.querySelectorAll("[data-op-partner-card]").forEach((card,index)=>{
        const timeline=gsap.timeline(initial?{scrollTrigger:{trigger:card,start:"top 94%",toggleActions:"play none none none"}}:{delay:index*.035});
        timeline.from(card,{y:24,opacity:0,duration:.6,ease:"power3.out"});
        timeline.from(card.querySelector("[data-op-directory-logo]"),{scale:.92,opacity:0,duration:.6,ease:"power3.out"},.08);
        timeline.from(card.querySelector("[data-op-card-accent]"),{scaleX:0,duration:.8,ease:"power3.out"},.1);
      });
    },section);
    const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
    return()=>{cancelAnimationFrame(frame);media.revert();};
  },[filter,query,paused]);
  return <section ref={root} data-op-directory id="partner-directory" tabIndex={-1} aria-labelledby="partner-directory-heading" className="scroll-mt-28 bg-[#edf5fb] py-14 outline-none sm:py-20 lg:py-24"><div className={containerClass}>
    <div data-op-reveal className="grid items-end gap-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-16"><div><Eyebrow>Meet our partners</Eyebrow><h2 id="partner-directory-heading" aria-label="The right capabilities. Connected." className={`${displayClass} mt-5 text-[clamp(32px,4vw,58px)] leading-[1.07] font-medium tracking-[-.05em]`}><span className="block"><Words text="The right capabilities." /></span><span className="block text-sky-700"><Words text="Connected." /></span></h2></div><div className="w-full max-w-[440px] lg:justify-self-end"><p className="mb-6 text-sm leading-[1.85] text-slate-600">Explore the people behind the platforms and the strengths each brings to the bigger picture.</p><div role="search" aria-label="Search partners"><label htmlFor={searchId} className="mb-2 block text-[9px] font-semibold tracking-[.12em] text-slate-500 uppercase">Find a partner</label><div className="relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-sky-600"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input id={searchId} aria-label="Search partners" type="search" value={query} onChange={event=>onQueryChange(event.target.value)} placeholder="Search names, platforms, or capabilities…" className="min-h-12 w-full min-w-0 rounded-lg border border-slate-200 bg-white py-3 pr-4 pl-11 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100" /></div></div></div></div>
    <div data-op-filter-bar className="mt-8 rounded-xl border border-white bg-white/85 p-3 sm:mt-10 sm:p-4"><div role="group" aria-label="Filter partners by capability" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">{categories.map(category=><button data-op-filter key={category.key} type="button" aria-pressed={filter===category.key} aria-controls="partner-results" onClick={()=>onFilterChange(category.key)} className={`inline-flex min-h-11 min-w-0 items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[11px] leading-relaxed font-medium sm:text-xs ${filter===category.key?"border-[#0b293e] bg-[#0b293e] text-white":"border-slate-200 bg-white text-slate-600"}`}><span>{category.label}</span><span aria-hidden="true" className={`grid min-w-5 shrink-0 place-items-center rounded px-1.5 py-0.5 text-[9px] ${filter===category.key?"bg-white/15 text-sky-200":"bg-slate-100 text-slate-500"}`}>{category.key==="all"?partners.length:partners.filter(partner=>partner.category===category.key).length}</span></button>)}</div></div>
    <div className="flex min-h-17 flex-wrap items-center justify-between gap-3 py-5"><p data-op-result-count aria-live="polite" aria-atomic="true" className="text-[11px] font-medium text-slate-600">{visible.length} {visible.length===1?"partner":"partners"}{filter==="all"?" in our ecosystem":` · ${categories.find(category=>category.key===filter).label}`}</p>{(filter!=="all"||query)&&<button type="button" onClick={onReset} className="min-h-11 text-xs font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4">Reset filters</button>}</div>
    <div id="partner-results" data-op-partner-grid className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">{visible.map(partner=><article data-op-partner-card data-partner={partner.key} key={partner.key} aria-labelledby={`partner-${partner.key}-heading`} className="flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white"><div className="flex min-h-32 flex-col items-start justify-between gap-5 border-b border-slate-100 bg-[#fbfcfd] px-6 py-6 sm:px-7"><div data-op-directory-logo className="relative h-12 w-full max-w-[200px]"><Image src={partner.image} alt="" fill sizes="200px" className="object-contain object-left" /></div><span className={`rounded-md px-2.5 py-1 text-[8px] font-semibold tracking-[.1em] uppercase ${accents[partner.category]}`}>{categories.find(category=>category.key===partner.category).label}</span></div><div className="flex flex-1 flex-col p-6 sm:p-7"><h3 id={`partner-${partner.key}-heading`} className={`${displayClass} text-2xl leading-tight font-medium tracking-[-.035em]`}>{partner.name}</h3><p className="mt-3 flex-1 pb-5 text-[13px] leading-[1.85] text-slate-600">{partner.description}</p><p className="border-t border-slate-100 pt-4 text-[10px] leading-relaxed font-medium text-slate-500">{partner.focus}</p></div><div data-op-card-accent aria-hidden="true" className={`h-0.5 origin-left ${partner.category==="cloud"?"bg-teal-300":partner.category==="business"?"bg-[#cfb8c8]":partner.category==="experience"?"bg-amber-200":"bg-sky-300"}`} /></article>)}</div>
    {!visible.length&&<div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center"><h3 className={`${displayClass} text-2xl font-medium tracking-[-.035em]`}>No matching partners</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">Try another name or capability, or explore the full ecosystem.</p><button type="button" onClick={onReset} className="mt-6 min-h-11 rounded-lg bg-[#0b293e] px-5 py-3 text-xs font-semibold text-white">Show all partners</button></div>}
  </div></section>;
}
