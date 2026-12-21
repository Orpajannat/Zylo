import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { challenges, faqs } from "./strategyData";
import { focus, Icon, Section, SectionHeading } from "./StrategyUI";

function Accordion({ items, name, paused, cards = false }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {}, root.current);
      const rows = Array.from(root.current.querySelectorAll("details"));
      const animate = event => {
        if (!event.currentTarget.open) return;
        const answer = event.currentTarget.querySelector("[data-ai-answer]");
        context.add(() => gsap.fromTo(answer, { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: .4, ease: "power2.out", overwrite: true }));
      };
      rows.forEach(row => row.addEventListener("toggle", animate));
      return () => { rows.forEach(row => row.removeEventListener("toggle", animate)); context.revert(); };
    }, root.current);
    return () => media.revert();
  }, [paused]);
  return <div ref={root} className={cards ? "space-y-3" : "divide-y divide-slate-200 border-y border-slate-200"}>{items.map((item,index) => <details data-ai-accordion key={item.question} name={name} className={`group min-w-0 ${cards ? "rounded-xl border border-slate-200 bg-white px-5 sm:px-6" : "px-1"}`} open={index===0&&name==="ai-challenges"}>
    <summary className={`flex min-h-20 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-sm leading-relaxed font-medium text-slate-800 marker:content-none [&::-webkit-details-marker]:hidden sm:text-base ${focus}`}><span className="min-w-0">{item.question}</span><span className="relative grid size-7 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-50 text-sky-700 group-open:border-sky-300 group-open:bg-sky-100"><span className="h-px w-2.5 bg-current" /><span className="absolute h-2.5 w-px bg-current transition-transform duration-300 group-open:rotate-90 motion-reduce:transition-none" /></span></summary>
    <div data-ai-answer className="max-w-[760px] pr-2 pb-6 text-sm leading-[1.9] text-slate-600 sm:pr-10">{item.answer}</div>
  </details>)}</div>;
}

export function Challenges({ displayClass, paused }) {
  return <Section data-ai-section aria-labelledby="challenges-heading" className="bg-[#f6f5f1]"><div className="grid items-start gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-16"><div className="lg:sticky lg:top-32"><SectionHeading eyebrow="Turn friction into a starting point" title="Make the next constraint a starting point." displayClass={displayClass} id="challenges-heading" /><p data-ai-reveal className="max-w-[340px] text-sm leading-[1.9] text-slate-600">Begin with what is getting in the way, then shape an approach around it.</p></div><Accordion items={challenges} name="ai-challenges" paused={paused} cards /></div></Section>;
}

export function FAQ({ displayClass, paused }) {
  return <Section data-ai-section aria-labelledby="faq-heading"><div className="grid items-start gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-16"><div className="lg:sticky lg:top-32"><SectionHeading eyebrow="Before we get started" title="Questions before the next step." displayClass={displayClass} id="faq-heading" /><p data-ai-reveal className="max-w-[320px] text-sm leading-[1.9] text-slate-600">Let’s discuss your data foundation and the priorities behind it.</p><Link data-ai-reveal href="/contact?interest=AI%20Strategy#contact-form" className={`mt-4 inline-flex min-h-12 items-center gap-5 text-sm font-semibold text-sky-700 ${focus}`}>Talk with our team<Icon className="size-4" /></Link></div><Accordion items={faqs} name="ai-faq" paused={paused} /></div></Section>;
}
