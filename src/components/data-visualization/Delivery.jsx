import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { delivery } from "./visualizationData";
import { Eyebrow, Icon, Section, SectionHeading } from "./VisualUI";

export default function Delivery({ displayClass, activeStep }) {
  const visual = useRef(null);
  const current = delivery[activeStep];
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => { gsap.fromTo(visual.current, { opacity: .25, y: 12 }, { opacity: 1, y: 0, duration: .55, ease: "power2.out" }); });
    return () => context.revert();
  }, [activeStep]);

  return <Section data-dv-section data-dv-delivery aria-labelledby="delivery-heading" className="border-y border-sky-100 bg-[#edf6fc]">
    <SectionHeading eyebrow="A practical path forward" title="From reporting needs to everyday decisions." text="A connected delivery approach, from source assessment to confident dashboard adoption." displayClass={displayClass} id="delivery-heading" />
    <div className="relative grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
      <div className="relative border-l border-sky-200/80 pl-6 sm:pl-8">
        <div data-dv-delivery-line className="absolute top-0 bottom-0 -left-px w-px origin-top bg-sky-500" aria-hidden="true" />
        {delivery.map((step, index) => <article key={step.key} data-dv-step data-step={index} id={`delivery-${step.key}`} className="relative scroll-mt-28 py-7 first:pt-1 last:pb-1 lg:flex lg:min-h-[210px] lg:flex-col lg:justify-center lg:first:pt-7 lg:last:pb-7"><span className={`absolute top-9 -left-[29px] size-[9px] rounded-full ring-4 ring-[#edf6fc] sm:-left-[37px] lg:top-1/2 ${activeStep === index ? "bg-sky-500" : "bg-sky-200"}`} aria-hidden="true" /><div data-dv-reveal><h3 className={`${displayClass} flex items-center gap-4 text-[clamp(26px,3vw,38px)] leading-tight font-medium tracking-[-.04em]`}><span className="font-mono text-xs tracking-normal text-sky-600">0{index + 1}</span>{step.title}</h3><p className="mt-4 max-w-[400px] text-sm leading-[1.9] text-sky-950/75">{step.text}</p><p className="mt-5 flex items-start gap-2.5 text-[11px] leading-relaxed font-medium text-sky-700"><Icon name="check" className="mt-px size-3.5 shrink-0" />{step.output}</p></div></article>)}
      </div>
      <div data-dv-delivery-visual className="sticky top-[max(130px,18svh)] hidden rounded-2xl border border-sky-200 bg-white p-8 shadow-[0_25px_65px_-40px_#07598544] lg:block xl:p-10" aria-hidden="true">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-slate-100 pb-5"><span className="text-[10px] font-semibold tracking-[.14em] text-slate-500 uppercase">Your reporting roadmap</span><span className="shrink-0 rounded-full bg-sky-50 px-3 py-1 font-mono text-[10px] text-sky-700">0{activeStep + 1} / 05</span></div>
        <Eyebrow>From questions to clear views</Eyebrow>
        <div ref={visual} className="mt-8"><p className={`${displayClass} text-[clamp(30px,3vw,46px)] leading-tight font-medium tracking-[-.04em]`}>{current.title}</p><p className="mt-3 text-xs leading-relaxed text-sky-700">{current.output}</p>
          <svg viewBox="0 0 420 230" fill="none" className="mt-6 h-auto w-full"><path d="M40 120C95 120 90 55 150 55S225 175 285 175 340 120 380 120" stroke="#bae6fd" strokeWidth="2" />{[[40,120],[125,60],[210,120],[295,173],[380,120]].map(([x,y], index) => <g key={x}><circle cx={x} cy={y} r={index === activeStep ? 24 : 15} fill={index <= activeStep ? "#e0f2fe" : "white"} stroke={index <= activeStep ? "#0ea5e9" : "#bae6fd"} /><circle cx={x} cy={y} r="4" fill={index <= activeStep ? "#0ea5e9" : "#bae6fd"} />{index === activeStep && <circle cx={x} cy={y} r="34" stroke="#7dd3fc" strokeDasharray="2 5" />}</g>)}</svg>
        </div>
        <div className="mt-2 flex gap-2">{delivery.map((step, index) => <span key={step.key} className={`h-1 min-w-0 flex-1 rounded-full ${index <= activeStep ? "bg-sky-400" : "bg-sky-100"}`} />)}</div>
      </div>
    </div>
  </Section>;
}
