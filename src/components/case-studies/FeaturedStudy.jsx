import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { caseStudies } from "./caseStudies";
import { Arrow } from "./CaseStudiesUI";

export default function FeaturedStudy({ displayClass, paused, onJump }) {
  const [active,setActive]=useState(0);
  const content=useRef(null);
  const study=caseStudies[active];
  useLayoutEffect(()=>{
    if(paused)return;
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      gsap.fromTo(content.current,{opacity:.25,y:12},{opacity:1,y:0,duration:.5,ease:"power3.out"});
    });
    return()=>media.revert();
  },[active,paused]);
  return <article data-cs-hero-art aria-labelledby="featured-study-title" className="mx-auto w-full max-w-[540px] overflow-hidden rounded-[22px] border border-white bg-white shadow-[0_25px_70px_-38px_#0c4a6e65]">
    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0b293e] px-5 py-4 text-white sm:px-6"><p className="flex items-center gap-2 text-[9px] font-semibold tracking-[.13em] text-sky-200 uppercase"><span data-cs-pulse className="size-1.5 rounded-full bg-sky-400" />Featured study</p><div className="flex items-center gap-3"><button type="button" aria-label="Previous featured study" onClick={()=>setActive(current=>(current+caseStudies.length-1)%caseStudies.length)} className="grid size-11 place-items-center rounded-lg border border-white/15 hover:bg-white/10"><Arrow className="size-3.5 rotate-180" /></button><span aria-live="polite" aria-atomic="true" className="min-w-10 text-center text-[10px] text-slate-300">0{active+1} / 05</span><button type="button" aria-label="Next featured study" onClick={()=>setActive(current=>(current+1)%caseStudies.length)} className="grid size-11 place-items-center rounded-lg border border-white/15 hover:bg-white/10"><Arrow className="size-3.5" /></button></div></div>
    <div ref={content} data-cs-feature-content><a data-cs-feature-link href={`#case-${study.key}`} onClick={event=>onJump(event,`case-${study.key}`)} aria-label={`Explore ${study.label} case study`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f8fb]"><Image src={study.image} alt={`Published ${study.label.toLowerCase()} dashboard preview`} fill preload={active===0} sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, (min-width: 640px) 540px, 92vw" className="object-contain p-4 sm:p-5" /></div>
      <div className="p-5 sm:p-6"><p className="text-[9px] font-semibold tracking-[.11em] text-sky-700 uppercase">{study.category}</p><h2 id="featured-study-title" className={`${displayClass} mt-3 min-h-[3.4em] text-[clamp(24px,2.2vw,31px)] leading-[1.13] font-medium tracking-[-.035em]`}>{study.title}</h2><div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4 text-[11px] font-semibold text-sky-700"><span>Explore this study</span><Arrow className="size-4 shrink-0" /></div></div>
    </a></div>
  </article>;
}
