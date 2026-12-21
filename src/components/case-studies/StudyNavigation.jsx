import { useLayoutEffect, useRef } from "react";
import { caseStudies } from "./caseStudies";
import { containerClass } from "./CaseStudiesUI";

export default function StudyNavigation({ active, onJump }) {
  const nav=useRef(null);
  useLayoutEffect(()=>{
    const element=nav.current;
    const center=()=>{
      const current=element.querySelector('[aria-current="location"]');
      if(current)element.scrollLeft=current.offsetLeft-element.clientWidth/2+current.clientWidth/2;
    };
    center();
    const observer=new ResizeObserver(center);
    observer.observe(element);
    return()=>observer.disconnect();
  },[active]);
  return <div data-cs-sticky-nav className="sticky top-(--case-header) z-20 border-y border-slate-200 bg-white/95 backdrop-blur-md"><div className={containerClass}><nav ref={nav} aria-label="Jump between case studies" className="relative flex min-w-0 gap-2 overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{caseStudies.map((study,index)=><a key={study.key} href={`#case-${study.key}`} onClick={event=>onJump(event,`case-${study.key}`)} aria-current={active===index?"location":undefined} className={`flex min-h-11 shrink-0 items-center gap-3 rounded-lg border px-4 py-2 text-[11px] font-medium ${active===index?"border-[#0b293e] bg-[#0b293e] text-white":"border-transparent text-slate-500 hover:bg-sky-50 hover:text-sky-800"}`}><span aria-hidden="true" className={`text-[9px] ${active===index?"text-sky-300":"text-slate-400"}`}>0{index+1}</span>{study.label}</a>)}</nav></div></div>;
}
