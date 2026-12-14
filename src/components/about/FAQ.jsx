"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

// Questions follow the supplied reference. Answers are editorial drafts based
// on the existing industry, expertise, core value, and support content.
const questions = [
  {
    key: "industries",
    topic: "Your industry",
    question: "What industries does Zylo serve?",
    answer: "Zylo works across industries including retail, manufacturing, real estate, healthcare, logistics, financial services, and hospitality. We shape ERP, analytics, and automation solutions around the way your business operates, rather than taking a one-size-fits-all approach.",
    icon: "industry",
  },
  {
    key: "approach",
    topic: "Our approach",
    question: "How is Zylo different from other consulting firms?",
    answer: "Our work connects ERP, data platforms, and AI-driven automation with your business goals. We go beyond system deployment to improve visibility, control, and operational efficiency, working alongside your team with clear communication and a focus on practical outcomes.",
    icon: "spark",
  },
  {
    key: "business-size",
    topic: "Built around you",
    question: "Do you work with small businesses or only large enterprises?",
    answer: "The right solution depends on your processes, priorities, and stage of growth. Whether you need to connect a few data sources or plan a broader enterprise transformation, we can discuss a scope that fits your current needs and leaves room to grow.",
    icon: "scale",
  },
  {
    key: "methodology",
    topic: "From idea to delivery",
    question: "What is your implementation methodology?",
    answer: "An implementation can include understanding your goals and existing systems, designing the solution, configuring and integrating the technology, testing, and preparing your team for handover. The delivery plan, milestones, and responsibilities are shaped around the project’s scope and requirements.",
    icon: "route",
  },
  {
    key: "support",
    topic: "Beyond the launch",
    question: "Do you provide ongoing support after project completion?",
    answer: "Support can include technical assistance, team training, handover, and ongoing maintenance. The scope of post-project support is agreed around your systems, operational needs, and project requirements, so expectations are clear before delivery.",
    icon: "support",
  },
  {
    key: "integration",
    topic: "Better connected",
    question: "Can Zylo integrate with our existing systems?",
    answer: "Yes. Integration is part of our expertise. We assess your existing applications, databases, and data sources to understand what can be connected, then design an approach for more consistent data flow across your business. Compatibility and access requirements are reviewed as part of that assessment.",
    icon: "connect",
  },
];

function TopicIcon({ type, className = "" }) {
  const paths = {
    industry: "M4 21V5h10v16M14 10h6v11M2 21h20M8 9h2m-2 4h2m-2 4h2m7-3h1m-1 3h1",
    spark: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z",
    scale: "M4 20h16M6 16v-3m6 3V9m6 7V5M5 8l6-4 4 1 5-3",
    route: "M6 5h10a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h10M3 5h6m9 13 3 3-3 3",
    support: "M4 13v-2a8 8 0 0 1 16 0v2M4 12H2v6h4v-6H4Zm16 0h2v6h-4v-6h2Zm0 6v2a2 2 0 0 1-2 2h-5",
    connect: "M9 7H7a5 5 0 0 0 0 10h2m6-10h2a5 5 0 0 1 0 10h-2M8 12h8",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d={paths[type]} /></svg>;
}

function Arrow({ className = "" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export default function FAQ() {
  const [openKey, setOpenKey] = useState(questions[0].key);
  const root = useRef(null);
  const instanceId = useId();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-about-faq-word]", { yPercent: 110, rotation: 3, opacity: 0, stagger: .1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: root.current, start: "top 88%", once: true } });
      gsap.from("[data-about-faq-intro]", { y: 22, opacity: 0, stagger: .1, duration: .8, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      gsap.from("[data-about-faq-list]", { y: 38, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: root.current.querySelector("[data-about-faq-list]"), start: "top 94%", once: true } });
    }, root);
    return () => media.revert();
  }, []);

  const onQuestionKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowDown") next = (index + 1) % questions.length;
    else if (event.key === "ArrowUp") next = (index - 1 + questions.length) % questions.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = questions.length - 1;
    else return;
    event.preventDefault();
    root.current.querySelectorAll("[data-about-faq-button]")[next].focus();
  };

  return (
    <section ref={root} id="about-faq" aria-labelledby={`${instanceId}-heading`} className={`${body.className} relative isolate overflow-clip bg-white py-16 text-sky-950 sm:py-24 lg:py-28`}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true"><div className="absolute -top-40 -left-64 size-[660px] rounded-full bg-sky-50/80 blur-3xl" /></div>
      <div className="mx-auto w-[calc(100%_-_40px)] max-w-[1440px] sm:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]">
        <div data-about-faq-intro className="mb-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-sky-100 pb-5 sm:mb-12 lg:mb-16">
          <p className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[.18em] text-sky-600 uppercase"><span className="size-1.5 rounded-full bg-sky-500" />A little more clarity</p>
          <p className="text-[11px] text-sky-700/65">Good questions. Clear answers.</p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[.85fr_1.25fr] lg:gap-14 xl:gap-24">
          <div className="min-w-0 lg:sticky lg:top-28 [@media(max-height:700px)]:static">
            <h2 id={`${instanceId}-heading`} aria-label="Frequently asked questions" className={`${display.className} max-w-[560px] text-[clamp(40px,4.8vw,74px)] leading-[1.03] font-medium tracking-[-.055em]`}>
              {["Frequently", "asked", "questions."].map((word, index) => <span key={word} className={`mr-[.2em] inline-block overflow-hidden pb-[.12em] align-bottom last:mr-0 ${index === 2 ? "text-sky-500" : ""}`}><span data-about-faq-word className="inline-block">{word}</span></span>)}
            </h2>
            <p data-about-faq-intro className="mt-5 max-w-[340px] text-sm leading-[1.85] text-sky-900/65 sm:text-base">Common questions about Zylo and our services. A clearer picture of how we can work together.</p>

            <div data-about-faq-intro className="relative mt-7 flex max-w-[400px] items-start gap-4 overflow-hidden rounded-2xl border border-sky-100 bg-sky-50/80 p-5 sm:mt-8 sm:p-6 lg:mt-10">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-white text-sky-600" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-5 3v-6a7.5 7.5 0 0 1 6-12h3.5a7.5 7.5 0 0 1 7.5 7.5Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></svg></span>
              <div className="min-w-0">
                <p className="text-base leading-snug font-medium tracking-[-.02em]">Still have a question?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-900/65">Let’s talk about your business.</p>
                <Link href="/contact#contact-form" className="group/contact mt-2 inline-flex min-h-11 max-w-full items-center gap-3 rounded-sm text-sm font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 transition-colors hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none">Talk to our team<Arrow className="size-4 shrink-0 transition-transform group-hover/contact:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></Link>
              </div>
            </div>
          </div>

          <div data-about-faq-list className="min-w-0 rounded-[24px] border border-sky-100 bg-white p-2 shadow-[0_16px_60px_-32px_rgba(3,105,161,0.16)] sm:rounded-[32px] sm:p-3">
            <div className="flex items-center gap-2.5 px-4 pt-4 pb-5 text-[9px] font-semibold tracking-[.16em] text-sky-600 uppercase sm:px-5 sm:pt-5 sm:pb-6"><span className="h-px w-5 bg-sky-400" />Getting to know Zylo</div>
            {questions.map((item, index) => {
              const open = openKey === item.key;
              const buttonId = `${instanceId}-${item.key}-question`;
              const panelId = `${instanceId}-${item.key}-answer`;
              return (
                <div key={item.key} data-about-faq-item data-open={open} className="group/question relative rounded-2xl border border-transparent transition-colors duration-300 data-[open=true]:border-sky-100 data-[open=true]:bg-sky-50/80 motion-reduce:transition-none">
                  <h3>
                    <button id={buttonId} type="button" data-about-faq-button aria-expanded={open} aria-controls={panelId} onClick={() => setOpenKey(open ? null : item.key)} onKeyDown={(event) => onQuestionKeyDown(event, index)} className="flex min-h-[88px] w-full items-center gap-3 rounded-2xl px-4 py-5 text-left text-[15px] leading-[1.5] font-medium tracking-[-.015em] text-sky-950 outline-offset-[-3px] transition-colors hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-sky-500 motion-reduce:transition-none sm:gap-4 sm:px-5 sm:py-6 sm:text-[17px]">
                      <TopicIcon type={item.icon} className="hidden size-5 shrink-0 text-sky-500 sm:block" />
                      <span className="min-w-0 flex-1 wrap-break-word">{item.question}</span>
                      <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-sky-200/80 bg-white text-sky-600 transition-[background-color,color,border-color] duration-300 group-data-[open=true]/question:border-sky-500 group-data-[open=true]/question:bg-sky-500 group-data-[open=true]/question:text-white motion-reduce:transition-none" aria-hidden="true"><span className="absolute h-px w-3 bg-current" /><span className="absolute h-3 w-px bg-current transition-transform duration-300 group-data-[open=true]/question:rotate-90 motion-reduce:transition-none" /></span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open} inert={!open} className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/question:grid-rows-[1fr] motion-reduce:transition-none" onTransitionEnd={(event) => { if (event.target === event.currentTarget && event.propertyName === "grid-template-rows") ScrollTrigger.refresh(); }}>
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-4 pt-0 pb-6 sm:pr-[68px] sm:pl-14">
                        <p className="mb-2.5 text-[9px] font-semibold tracking-[.14em] text-sky-600 uppercase">{item.topic}</p>
                        <p className="max-w-[600px] text-[13px] leading-[1.9] text-sky-900/70 sm:text-sm">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                  {index < questions.length - 1 && <span className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-sky-100 transition-opacity group-data-[open=true]/question:opacity-0 motion-reduce:transition-none sm:inset-x-5" aria-hidden="true" />}
                </div>
              );
            })}
            <p className="px-4 pt-6 pb-4 text-[11px] leading-relaxed text-sky-700/60 sm:px-5 sm:pb-5">Built around your business. Connected to your goals.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
