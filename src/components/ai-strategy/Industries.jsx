import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { industries } from "./strategyData";
import { container, focus, Icon, SectionHeading, sectionSpace } from "./StrategyUI";

export default function Industries({ displayClass }) {
  const [active, setActive] = useState(0);
  const tabs = useRef(null);
  const panel = useRef(null);
  const industry = industries[active];
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => gsap.fromTo(panel.current.querySelectorAll("[data-ai-industry-content]"), { opacity: .3, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .04, ease: "power2.out" }));
    return () => context.revert();
  }, [active]);

  const onKeyDown = event => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % industries.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active + industries.length - 1) % industries.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = industries.length - 1;
    if (next === undefined) return;
    event.preventDefault(); setActive(next); tabs.current.querySelectorAll('[role="tab"]')[next].focus();
  };

  return <section data-ai-section aria-labelledby="industries-heading" className={`${container} ${sectionSpace}`}>
    <SectionHeading eyebrow="Built around your context" title="Different industries. Connected possibilities." displayClass={displayClass} id="industries-heading" />
    <div data-ai-reveal ref={tabs} role="tablist" aria-label="Big-data applications by industry" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:flex xl:flex-wrap">{industries.map((item, index) => <button key={item.key} type="button" role="tab" id={`industry-tab-${item.key}`} aria-selected={active === index} aria-controls="industry-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} className={`min-h-12 min-w-0 rounded-2xl border px-4 py-3 text-left text-[11px] leading-relaxed font-medium transition-colors sm:text-xs xl:rounded-full ${active === index ? "border-sky-600 bg-sky-600 text-white" : "border-sky-200 bg-white/80 text-sky-800 hover:border-sky-400"} ${focus}`}>{item.label}</button>)}</div>
    <div ref={panel} data-ai-card id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${industry.key}`} tabIndex={0} className={`mt-6 grid min-h-[370px] min-w-0 gap-8 rounded-[30px] border border-white/95 bg-white/85 p-6 backdrop-blur-md sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-12 ${focus}`}>
      <div data-ai-industry-content><p className="text-[10px] font-semibold tracking-[.13em] text-sky-600 uppercase">{industry.label}</p><h3 className={`${displayClass} mt-5 max-w-[560px] text-[clamp(28px,3.6vw,48px)] leading-[1.08] font-medium tracking-[-.045em]`}>{industry.title}</h3><p className="mt-5 max-w-[390px] text-sm leading-[1.8] text-sky-950/70">Start with the operational question, then connect the information needed to explore it.</p></div>
      <ul className="space-y-4">{industry.topics.map(topic => <li data-ai-industry-content key={topic} className="flex items-start gap-3 border-b border-sky-100 pb-4 text-sm leading-relaxed text-sky-800 last:border-0 last:pb-0"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-sky-500" />{topic}</li>)}</ul>
    </div>
  </section>;
}
