"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Hero from "./Hero";
import StudySection from "./StudySection";
import StudyNavigation from "./StudyNavigation";
import ContactCTA from "./ContactCTA";
import { caseStudies } from "./caseStudies";
import { Arrow, containerClass, Eyebrow } from "./CaseStudiesUI";
import { animateCaseStudies } from "./sectionMotion";
import styles from "./CaseStudiesPage.module.css";

const display=Bricolage_Grotesque({subsets:["latin"],display:"swap"});
const body=Hanken_Grotesk({subsets:["latin"],display:"swap"});

export default function CaseStudiesPage() {
  const root=useRef(null),syncMotion=useRef(null),pausedRef=useRef(false),scrollTween=useRef(null);
  const [paused,setPaused]=useState(false);
  const [activeStudy,setActiveStudy]=useState(0);
  useEffect(()=>{pausedRef.current=paused;syncMotion.current?.();},[paused]);
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
    const page=root.current,header=document.querySelector("body > header"),media=gsap.matchMedia();
    let disposed=false,frame;
    const headerHeight=()=>Math.ceil(header?.getBoundingClientRect().height||80);
    page.style.setProperty("--case-header",`${headerHeight()}px`);
    media.add({all:"all",reduced:"(prefers-reduced-motion: reduce)"},({conditions})=>{
      page.dataset.motion=conditions.reduced?"reduced":"animated";
      page.querySelectorAll("[data-cs-study]").forEach((section,index)=>ScrollTrigger.create({trigger:section,start:"top 45%",end:"bottom 45%",onEnter:()=>setActiveStudy(index),onEnterBack:()=>setActiveStudy(index)}));
      if(conditions.reduced)return;
      const groups=[],entrances=[];
      const track=animation=>{
        entrances.push(animation);
        animation.eventCallback("onStart",()=>{if(pausedRef.current)animation.progress(1).pause();});
        return animation;
      };
      const loops=(owner,tweens)=>groups.push({owner,tweens,visible:false});
      animateCaseStudies(page,{track,loops});
      const sync=()=>{
        if(pausedRef.current)entrances.filter(animation=>animation.isActive()).forEach(animation=>animation.progress(1).pause());
        groups.forEach(group=>group.tweens.forEach(tween=>tween.paused(document.hidden||pausedRef.current||!group.visible)));
      };
      syncMotion.current=sync;
      const visibility=new IntersectionObserver(entries=>{entries.forEach(entry=>groups.filter(group=>group.owner===entry.target).forEach(group=>{group.visible=entry.isIntersecting;}));sync();},{rootMargin:"80px 0px"});
      groups.forEach(group=>visibility.observe(group.owner));
      document.addEventListener("visibilitychange",sync);
      return()=>{visibility.disconnect();document.removeEventListener("visibilitychange",sync);syncMotion.current=null;};
    },page);
    const refresh=()=>{
      if(disposed)return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{if(!disposed){page.style.setProperty("--case-header",`${headerHeight()}px`);ScrollTrigger.refresh();}});
    };
    const observer=new ResizeObserver(refresh);
    observer.observe(page);
    if(header)observer.observe(header);
    document.fonts.ready.then(refresh);
    return()=>{disposed=true;observer.disconnect();cancelAnimationFrame(frame);scrollTween.current?.kill();media.revert();syncMotion.current=null;};
  },[]);
  const jump=(event,id)=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    const target=document.getElementById(id);
    if(!target||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    event.preventDefault();scrollTween.current?.kill();
    const offsetY=(document.querySelector("body > header")?.getBoundingClientRect().height||80)+(target.hasAttribute("data-cs-study")?(document.querySelector("[data-cs-sticky-nav]")?.getBoundingClientRect().height||68):0)+24;
    scrollTween.current=gsap.to(window,{scrollTo:{y:target,offsetY,autoKill:true},duration:1.1,ease:"power3.inOut",onComplete:()=>target.focus({preventScroll:true})});
  };
  return <main ref={root} data-cs-page data-motion-paused={paused} className={`${styles.page} ${body.className} relative isolate min-w-0 overflow-clip bg-white text-slate-900`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={()=>setPaused(current=>!current)} onJump={jump} />
    <section id="selected-work" data-cs-work-intro tabIndex={-1} aria-labelledby="selected-work-heading" className="scroll-mt-28 bg-white py-14 outline-none sm:py-20"><div className={containerClass}>
      <div data-cs-reveal className="grid items-end gap-5 lg:grid-cols-[1.2fr_.8fr] lg:gap-16"><div><Eyebrow>Inside the work</Eyebrow><h2 id="selected-work-heading" className={`${display.className} mt-5 text-[clamp(32px,3.5vw,52px)] leading-[1.08] font-medium tracking-[-.045em]`}>Different challenges.<br /><span className="text-sky-700">A clearer way forward.</span></h2></div><p className="max-w-[340px] text-sm leading-[1.85] text-slate-600 lg:justify-self-end">Explore the business challenge, the connected approach, and what changed.</p></div>
      <nav aria-label="Explore case studies" className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 lg:grid-cols-5">{caseStudies.map((study,index)=><a data-cs-index key={study.key} aria-label={`${study.label} case study`} href={`#case-${study.key}`} onClick={event=>jump(event,`case-${study.key}`)} className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white"><div data-cs-index-visual className="relative aspect-[16/10] overflow-hidden bg-[#f4f8fb]"><Image src={study.image} alt="" fill sizes="(min-width: 1536px) 290px, (min-width: 1024px) 19vw, (min-width: 640px) 31vw, 45vw" className="object-contain p-2.5" /></div><div className="flex items-center justify-between gap-3 p-4"><span className="min-w-0 text-xs font-semibold text-slate-800">{study.label}</span><span aria-hidden="true" className="flex items-center gap-2 text-[9px] text-slate-400"><span className="hidden sm:inline">0{index+1}</span><Arrow className="size-3.5 shrink-0 -rotate-45 text-sky-700" /></span></div></a>)}</nav>
    </div></section>
    <div data-cs-studies><StudyNavigation active={activeStudy} onJump={jump} />{caseStudies.map((study,index)=><StudySection key={study.key} study={study} index={index} displayClass={display.className} />)}</div>
    <ContactCTA displayClass={display.className} />
  </main>;
}
