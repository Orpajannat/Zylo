import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { industries } from "./strategyData";
import { focus, Icon, Section, SectionHeading } from "./StrategyUI";

export default function Industries({ displayClass, paused }) {
  const [active, setActive] = useState(0);
  const tabs = useRef(null);
  const panel = useRef(null);
  const industry = industries[active];
  useLayoutEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => { gsap.fromTo(panel.current.querySelectorAll("[data-ai-industry-content]"), { opacity: .25, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .065, ease: "power3.out" }); });
    return () => media.revert();
  }, [active, paused]);
  const onKeyDown = event => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active+1)%industries.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active+industries.length-1)%industries.length;
    if (event.key === "Home") next=0;
    if (event.key === "End") next=industries.length-1;
    if (next===undefined) return;
    event.preventDefault(); setActive(next); tabs.current.querySelectorAll('[role="tab"]')[next].focus();
  };
  return <Section data-ai-section aria-labelledby="industries-heading" className="border-y border-teal-100/80 bg-[#edf8f4]">
    <SectionHeading eyebrow="Built around your context" title="Different industries. Connected possibilities." displayClass={displayClass} id="industries-heading" />
    <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
      <div ref={tabs} role="tablist" aria-label="AI applications by industry" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">{industries.map((item,index) => <button key={item.key} type="button" role="tab" id={`industry-tab-${item.key}`} aria-selected={active===index} aria-controls="industry-panel" tabIndex={active===index?0:-1} onClick={()=>setActive(index)} className={`flex min-h-14 min-w-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-[11px] leading-relaxed font-medium sm:text-xs ${active===index ? "border-[#0b293e] bg-[#0b293e] text-white" : "border-teal-100 bg-white text-slate-600"} ${focus}`}><span aria-hidden="true" className={`hidden text-[9px] lg:inline ${active===index?"text-sky-300":"text-slate-400"}`}>0{index+1}</span><span className="min-w-0">{item.label}</span></button>)}</div>
      <div ref={panel} data-ai-card id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${industry.key}`} tabIndex={0} className={`min-w-0 overflow-hidden rounded-[22px] border border-teal-200/70 bg-white shadow-[0_20px_55px_-40px_#0f766e55] ${focus}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4 sm:px-8"><p className="text-[9px] font-semibold tracking-[.13em] text-slate-400 uppercase">Use-case explorer</p><p className="text-[10px] font-medium text-sky-700">0{active+1} / 06</p></div>
        <div className="grid min-h-[410px] gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_1fr] xl:items-center xl:gap-10 xl:p-10"><div data-ai-industry-content><span className="mb-5 grid size-12 place-items-center rounded-xl bg-teal-50 text-teal-700"><Icon name={["route","shield","target","layers","bars","people"][active]} className="size-6" /></span><p className="text-[10px] font-semibold tracking-[.11em] text-sky-700 uppercase">{industry.label}</p><h3 className={`${displayClass} mt-4 text-[clamp(28px,3.2vw,44px)] leading-[1.1] font-medium tracking-[-.045em]`}>{industry.title}</h3><p className="mt-5 max-w-[390px] text-sm leading-[1.85] text-slate-600">Start with the operational question, then connect the information needed to explore it.</p></div><ul className="space-y-4">{industry.topics.map((topic,index) => <li data-ai-industry-content key={topic} className="flex items-start gap-3 border-b border-slate-100 pb-4 text-[13px] leading-relaxed text-slate-600 last:border-0 last:pb-0"><span className="mt-px text-[9px] font-semibold text-teal-600">0{index+1}</span>{topic}</li>)}</ul></div>
      </div>
    </div>
  </Section>;
}
