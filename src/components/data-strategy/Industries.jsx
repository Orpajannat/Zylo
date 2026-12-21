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
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(panel.current.querySelectorAll("[data-ds-industry-content]"), { opacity: .3, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .06, ease: "power2.out" });
    });
    return () => media.revert();
  }, [active, paused]);

  const onKeyDown = event => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % industries.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active + industries.length - 1) % industries.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = industries.length - 1;
    if (next === undefined) return;
    event.preventDefault(); setActive(next); tabs.current.querySelectorAll('[role="tab"]')[next].focus();
  };

  return <Section data-ds-section aria-labelledby="industries-heading" className="bg-[#0b293e] text-white">
    <SectionHeading eyebrow="The question changes by industry" title="Insight in your business context." text="Different industries. Different questions. One connected approach to finding the answers." displayClass={displayClass} id="industries-heading" light />
    <div data-ds-reveal ref={tabs} role="tablist" aria-label="Analytics by industry" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:flex xl:flex-wrap">{industries.map((item, index) => <button key={item.key} type="button" role="tab" id={`industry-tab-${item.key}`} aria-selected={active === index} aria-controls="industry-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} className={`min-h-12 min-w-0 rounded-lg border px-4 py-3 text-left text-[11px] leading-relaxed font-medium transition-colors sm:text-xs ${active === index ? "border-sky-400 bg-sky-400 text-sky-950" : "border-white/20 bg-white/5 text-slate-200 hover:border-sky-400 hover:bg-white/10"} ${focus}`}>{item.label}</button>)}</div>
    <div ref={panel} data-ds-card id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${industry.key}`} tabIndex={0} className={`mt-6 grid min-h-[350px] min-w-0 gap-8 rounded-2xl border border-white/15 bg-[#12364d] p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-12 ${focus}`}>
      <div data-ds-industry-content><p className="flex items-center gap-3 text-[10px] font-semibold tracking-[.13em] text-sky-300 uppercase"><Icon name="layers" className="size-5" />{industry.label}</p><h3 className={`${displayClass} mt-5 max-w-[560px] text-[clamp(28px,3.6vw,48px)] leading-[1.08] font-medium tracking-[-.045em]`}>{industry.title}</h3><p className="mt-5 max-w-[390px] text-sm leading-[1.8] text-slate-300">Start with a focused use case. Connect the information that helps your team act.</p></div>
      <ul className="space-y-4">{industry.topics.map(topic => <li data-ds-industry-content key={topic} className="flex items-start gap-3 border-b border-white/10 pb-4 text-sm leading-relaxed text-slate-200 last:border-0 last:pb-0"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-sky-400" />{topic}</li>)}</ul>
    </div>
  </Section>;
}
