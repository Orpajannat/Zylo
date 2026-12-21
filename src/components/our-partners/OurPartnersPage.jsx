"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Hero from "./Hero";
import PartnerDirectory from "./PartnerDirectory";
import WhyPartner from "./WhyPartner";
import ContactCTA from "./ContactCTA";
import { animatePartnerSections } from "./sectionMotion";
import styles from "./OurPartnersPage.module.css";

const display=Bricolage_Grotesque({subsets:["latin"],display:"swap"});
const body=Hanken_Grotesk({subsets:["latin"],display:"swap"});

export default function OurPartnersPage() {
  const root=useRef(null),syncMotion=useRef(null),pausedRef=useRef(false),scrollTween=useRef(null);
  const [paused,setPaused]=useState(false),[filter,setFilter]=useState("all"),[query,setQuery]=useState("");
  useEffect(()=>{pausedRef.current=paused;syncMotion.current?.();},[paused]);
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
    const page=root.current,media=gsap.matchMedia();
    let disposed=false,frame;
    media.add({all:"all",reduced:"(prefers-reduced-motion: reduce)"},({conditions})=>{
      page.dataset.motion=conditions.reduced?"reduced":"animated";
      if(conditions.reduced)return;
      const groups=[],entrances=[];
      const track=animation=>{
        entrances.push(animation);
        animation.eventCallback("onStart",()=>{if(pausedRef.current)animation.progress(1).pause();});
        return animation;
      };
      const loops=(owner,tweens,options={})=>groups.push({owner,tweens,visible:false,hovered:false,...options});
      animatePartnerSections(page,{track,loops});
      const sync=()=>{
        if(pausedRef.current)entrances.filter(animation=>animation.isActive()).forEach(animation=>animation.progress(1).pause());
        groups.forEach(group=>group.tweens.forEach(tween=>tween.paused(document.hidden||pausedRef.current||!group.visible||group.hovered)));
      };
      syncMotion.current=sync;
      const visibility=new IntersectionObserver(entries=>{entries.forEach(entry=>groups.filter(group=>group.owner===entry.target).forEach(group=>{group.visible=entry.isIntersecting;}));sync();},{rootMargin:"80px 0px"});
      const hoverCleanup=[];
      groups.forEach(group=>{
        visibility.observe(group.owner);
        if(!group.pauseOnHover)return;
        const enter=event=>{if(event.pointerType==="mouse"){group.hovered=true;sync();}};
        const leave=()=>{group.hovered=false;sync();};
        group.owner.addEventListener("pointerenter",enter);group.owner.addEventListener("pointerleave",leave);
        hoverCleanup.push(()=>{group.owner.removeEventListener("pointerenter",enter);group.owner.removeEventListener("pointerleave",leave);});
      });
      document.addEventListener("visibilitychange",sync);
      return()=>{visibility.disconnect();hoverCleanup.forEach(remove=>remove());document.removeEventListener("visibilitychange",sync);syncMotion.current=null;};
    },page);
    const refresh=()=>{
      if(disposed)return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{if(!disposed)ScrollTrigger.refresh();});
    };
    const observer=new ResizeObserver(refresh);
    observer.observe(page);document.fonts.ready.then(refresh);
    return()=>{disposed=true;observer.disconnect();cancelAnimationFrame(frame);scrollTween.current?.kill();media.revert();syncMotion.current=null;};
  },[]);
  const jump=(event,id)=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    const target=document.getElementById(id);
    if(!target||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    event.preventDefault();scrollTween.current?.kill();
    scrollTween.current=gsap.to(window,{scrollTo:{y:target,offsetY:(document.querySelector("body > header")?.getBoundingClientRect().height||80)+24,autoKill:true},duration:1.1,ease:"power3.inOut",onComplete:()=>target.focus({preventScroll:true})});
  };
  const categoryJump=(event,key)=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    setFilter(key);setQuery("");jump(event,"partner-directory");
  };
  return <main ref={root} data-op-page data-motion-paused={paused} className={`${styles.page} ${body.className} relative isolate min-w-0 overflow-clip bg-white text-slate-900`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={()=>setPaused(current=>!current)} onJump={jump} onCategory={categoryJump} />
    <PartnerDirectory displayClass={display.className} filter={filter} onFilterChange={setFilter} query={query} onQueryChange={setQuery} onReset={()=>{setFilter("all");setQuery("");}} paused={paused} />
    <WhyPartner displayClass={display.className} /><ContactCTA displayClass={display.className} />
  </main>;
}
