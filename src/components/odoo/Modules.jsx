import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { modules } from "./odooData";
import { focus, Icon, Section, SectionHeading } from "./OdooUI";

export default function Modules({ displayClass, paused }) {
  const [active,setActive]=useState(0);
  const tabs=useRef(null), panel=useRef(null);
  const current=modules[active];
  useLayoutEffect(()=>{
    if(paused)return;
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      gsap.fromTo(panel.current.querySelectorAll("[data-od-module-content]"),{opacity:.25,y:12},{opacity:1,y:0,duration:.5,stagger:.065,ease:"power3.out"});
      gsap.fromTo(panel.current.querySelectorAll("[data-od-app-card]"),{opacity:.2,y:10,scale:.95},{opacity:1,y:0,scale:1,duration:.45,stagger:.07,ease:"power3.out"});
    });
    return()=>media.revert();
  },[active,paused]);
  const onKeyDown=event=>{
    let next;
    if(event.key==="ArrowRight"||event.key==="ArrowDown")next=(active+1)%modules.length;
    if(event.key==="ArrowLeft"||event.key==="ArrowUp")next=(active+modules.length-1)%modules.length;
    if(event.key==="Home")next=0;
    if(event.key==="End")next=modules.length-1;
    if(next===undefined)return;
    event.preventDefault();setActive(next);tabs.current.querySelectorAll('[role="tab"]')[next].focus();
  };
  return <Section data-od-section data-od-dark id="odoo-modules" aria-labelledby="modules-heading" className="scroll-mt-28 bg-[#0b293e] text-white">
    <SectionHeading eyebrow="A connected family of apps" title="Start where your business needs it." text="Use the app overview to begin the conversation. Confirm the fit, dependencies, and scope with your team." displayClass={displayClass} id="modules-heading" light />
    <div className="grid items-start gap-6 lg:grid-cols-[270px_1fr] lg:gap-8">
      <div ref={tabs} role="tablist" aria-label="Explore Odoo modules" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">{modules.map((item,index)=><button key={item.key} type="button" role="tab" id={`module-tab-${item.key}`} aria-selected={active===index} aria-controls="module-panel" tabIndex={active===index?0:-1} onClick={()=>setActive(index)} className={`flex min-h-16 min-w-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-[11px] leading-relaxed font-medium sm:text-xs ${active===index?"border-[#e8dce4] bg-[#e8dce4] text-[#493544]":"border-white/15 bg-white/5 text-slate-300"} ${focus}`}><Icon name={item.icon} className="hidden size-4 shrink-0 sm:block" /><span className="min-w-0">{item.label}</span><span aria-hidden="true" className="ml-auto hidden text-[9px] opacity-50 lg:inline">0{index+1}</span></button>)}</div>
      <div ref={panel} data-od-card id="module-panel" role="tabpanel" aria-labelledby={`module-tab-${current.key}`} tabIndex={0} className={`min-w-0 overflow-hidden rounded-[22px] border border-white bg-white text-slate-900 ${focus}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#faf8fa] px-6 py-4 sm:px-8"><p className="text-[9px] font-semibold tracking-[.13em] text-[#714b67] uppercase">Explore your app connections</p><p className="text-[10px] font-medium text-slate-500">Module 0{active+1} / 06</p></div>
        <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1.1fr_.9fr] xl:items-center xl:gap-10 xl:p-10"><div data-od-module-content><span className="grid size-12 place-items-center rounded-xl bg-[#f5edf3] text-[#714b67]"><Icon name={current.icon} className="size-6" /></span><p className="mt-5 text-[10px] font-semibold tracking-[.1em] text-[#714b67] uppercase">{current.label}</p><h3 className={`${displayClass} mt-4 text-[clamp(28px,3.1vw,42px)] leading-[1.1] font-medium tracking-[-.045em]`}>{current.title}</h3><p className="mt-5 max-w-[480px] text-sm leading-[1.85] text-slate-600">{current.text}</p></div>
          <div data-od-module-content><p className="text-[9px] font-semibold tracking-[.13em] text-slate-400 uppercase">Apps to explore</p><ul className={`mt-4 grid grid-cols-2 gap-2 ${current.apps.length===3?"sm:grid-cols-3":""}`}>{current.apps.map((app,index)=><li data-od-app-card key={app} className={`flex min-h-24 min-w-0 flex-col items-start justify-between gap-3 rounded-xl border border-slate-100 p-4 text-[11px] leading-relaxed font-medium ${index%2?"bg-[#edf6fc] text-sky-800":"bg-[#f5edf3] text-[#714b67]"}`}><Icon name={current.icon} className="size-5" /><span>{app}</span></li>)}</ul><ul className="mt-7 space-y-4">{current.topics.map((topic,index)=><li key={topic} className="flex items-start gap-3 border-b border-slate-100 pb-4 text-[13px] leading-relaxed text-slate-600 last:border-0 last:pb-0"><span className="mt-px text-[9px] font-semibold text-[#946087]">0{index+1}</span>{topic}</li>)}</ul></div>
        </div>
      </div>
    </div>
    <a data-od-reveal href="https://www.odoo.com/page/all-apps" target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex min-h-11 items-center gap-3 text-xs font-medium text-sky-300 hover:text-white ${focus}`}>Browse Odoo’s app catalog<Icon className="size-4" /><span className="sr-only">(opens in a new tab)</span></a>
  </Section>;
}
