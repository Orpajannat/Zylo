import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { modules } from "./odooData";
import { container, focus, Icon, SectionHeading, sectionSpace } from "./OdooUI";

export default function Modules({ displayClass }) {
  const [active, setActive] = useState(0);
  const tabs = useRef(null);
  const panel = useRef(null);
  const current = modules[active];
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => gsap.fromTo(panel.current.querySelectorAll("[data-od-module-content]"), { opacity: .3, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .04, ease: "power2.out" }));
    return () => context.revert();
  }, [active]);
  const onKeyDown = event => {
    let next;
    if (event.key==="ArrowRight" || event.key==="ArrowDown") next=(active+1)%modules.length;
    if (event.key==="ArrowLeft" || event.key==="ArrowUp") next=(active+modules.length-1)%modules.length;
    if (event.key==="Home") next=0;
    if (event.key==="End") next=modules.length-1;
    if (next===undefined) return;
    event.preventDefault();setActive(next);tabs.current.querySelectorAll('[role="tab"]')[next].focus();
  };
  return <section data-od-section aria-labelledby="modules-heading" className={`${container} ${sectionSpace}`}><SectionHeading eyebrow="A connected family of apps" title="Start where your business needs it." text="Use the app overview to begin the conversation. Confirm the fit, dependencies, and scope with your team." displayClass={displayClass} id="modules-heading" /><div data-od-reveal ref={tabs} role="tablist" aria-label="Explore Odoo modules" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:flex xl:flex-wrap">{modules.map((item,index) => <button key={item.key} type="button" role="tab" id={`module-tab-${item.key}`} aria-selected={active===index} aria-controls="module-panel" tabIndex={active===index?0:-1} onClick={()=>setActive(index)} className={`min-h-12 min-w-0 rounded-2xl border px-4 py-3 text-left text-[11px] leading-relaxed font-medium transition-colors sm:text-xs xl:rounded-full ${active===index?"border-sky-600 bg-sky-600 text-white":"border-sky-200 bg-white/80 text-sky-800 hover:border-sky-400"} ${focus}`}>{item.label}</button>)}</div><div ref={panel} data-od-card id="module-panel" role="tabpanel" aria-labelledby={`module-tab-${current.key}`} tabIndex={0} className={`mt-6 grid min-h-[390px] min-w-0 gap-8 rounded-[30px] border border-white/95 bg-white/85 p-6 backdrop-blur-md sm:p-9 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-16 lg:p-12 ${focus}`}><div data-od-module-content><Icon name={current.icon} className="size-7 text-sky-500" /><h3 className={`${displayClass} mt-5 max-w-[600px] text-[clamp(28px,3.4vw,46px)] leading-[1.08] font-medium tracking-[-.045em]`}>{current.title}</h3><p className="mt-5 max-w-[480px] text-sm leading-[1.85] text-sky-950/75">{current.text}</p></div><div data-od-module-content><p className="text-[10px] font-semibold tracking-[.13em] text-sky-700 uppercase">Apps to explore</p><ul className="mt-4 flex flex-wrap gap-2">{current.apps.map(app=><li key={app} className="rounded-full border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-800">{app}</li>)}</ul><ul className="mt-7 space-y-4">{current.topics.map(topic=><li key={topic} className="flex items-start gap-3 border-b border-sky-100 pb-4 text-sm leading-relaxed text-sky-800 last:border-0 last:pb-0"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-sky-500" />{topic}</li>)}</ul></div></div><a href="https://www.odoo.com/page/all-apps" target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex min-h-11 items-center gap-3 text-xs font-medium text-sky-700 ${focus}`}>Browse Odoo’s app catalog<Icon className="size-4" /><span className="sr-only">(opens in a new tab)</span></a></section>;
}
