import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { industries } from "./visualizationData";
import { focus, Icon, Section, SectionHeading } from "./VisualUI";

export default function Industries({ displayClass }) {
  const [active, setActive] = useState(0);
  const tabs = useRef(null);
  const panel = useRef(null);
  const industry = industries[active];
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => gsap.fromTo(panel.current.querySelectorAll("[data-dv-industry-content]"), { opacity: .3, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .04, ease: "power2.out" }));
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

  return <Section data-dv-section data-dv-dark aria-labelledby="industries-heading" className="bg-[#0b293e] text-white">
    <SectionHeading eyebrow="Built around your context" title="A clearer view of your business." text="From the production floor to the boardroom, bring the right measures into focus for each team." displayClass={displayClass} id="industries-heading" light />
    <div data-dv-reveal ref={tabs} role="tablist" aria-label="Visualization by industry" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3">{industries.map((item, index) => <button key={item.key} type="button" role="tab" id={`industry-tab-${item.key}`} aria-selected={active === index} aria-controls="industry-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} className={`min-h-12 min-w-0 rounded-lg border px-4 py-3 text-left text-[11px] leading-relaxed font-medium sm:text-xs ${active === index ? "border-sky-400 bg-sky-400 text-sky-950" : "border-white/20 bg-white/5 text-slate-200"} ${focus}`}>{item.label}</button>)}</div>
    <div ref={panel} data-dv-card id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${industry.key}`} tabIndex={0} className={`mt-6 grid min-h-[350px] min-w-0 gap-8 rounded-2xl border border-white/15 bg-[#12364d] p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-12 ${focus}`}>
      <div data-dv-industry-content><p className="flex items-center gap-3 text-[10px] font-semibold tracking-[.13em] text-sky-300 uppercase"><Icon name="bars" className="size-5" />{industry.label}</p><h3 className={`${displayClass} mt-5 max-w-[560px] text-[clamp(28px,3.6vw,48px)] leading-[1.08] font-medium tracking-[-.045em]`}>{industry.title}</h3><p className="mt-5 max-w-[390px] text-sm leading-[1.8] text-slate-300">Bring the measures and information behind each role into a view designed for that work.</p></div>
      <ul className="space-y-4">{industry.topics.map(topic => <li data-dv-industry-content key={topic} className="flex items-start gap-3 border-b border-white/10 pb-4 text-sm leading-relaxed text-slate-200 last:border-0 last:pb-0"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-sky-400" />{topic}</li>)}</ul>
    </div>
  </Section>;
}
