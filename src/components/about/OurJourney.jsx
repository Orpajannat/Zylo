"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

const milestones = [
  { key: "founded", year: "2024", label: "The beginning", title: "Zylo Founded", text: "Established in Bangladesh with a vision to transform businesses through data and automation.", tags: ["Bangladesh", "Data & automation"], caption: "An idea takes shape", art: "seed" },
  { key: "global", year: "2024", label: "Beyond borders", title: "Global Expansion", text: "Partnered with system integrators worldwide to serve clients across multiple continents.", tags: ["Global partnerships", "Connected expertise"], caption: "Local roots. Global reach.", art: "globe" },
  { key: "portfolio", year: "2025", label: "A wider perspective", title: "Service Portfolio Expansion", text: "Expanded from analytics to full-scale ERP and AI-powered automation solutions.", tags: ["Analytics", "ERP", "AI & automation"], caption: "More possibilities, connected", art: "systems" },
  { key: "growth", year: "2026", label: "The next horizon", title: "Continued Growth", text: "Serving organizations globally with scalable, business-first digital transformation.", tags: ["Scalable solutions", "Business-first"], caption: "Built for what comes next", art: "growth" },
];

const container = "mx-auto w-[calc(100%_-_40px)] max-w-[1440px] sm:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";

function JourneyArt({ type }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="h-full w-full overflow-visible text-sky-500" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="200" cy="200" r="173" fill="#f0f9ff" />
      <g data-journey-orbit className="origin-center">
        <circle cx="200" cy="200" r="180" stroke="#bae6fd" strokeDasharray="2 12" />
        <circle cx="200" cy="20" r="4" fill="#38bdf8" />
        <circle cx="200" cy="380" r="4" fill="#38bdf8" />
      </g>
      <path d="M14 200h18m-9-9v18m345-9h18m-9-9v18" stroke="#7dd3fc" />
      {type === "seed" && <>
        <ellipse cx="200" cy="291" rx="104" ry="24" fill="#e0f2fe" />
        <path data-journey-draw pathLength="1" d="M105 256l95-54 95 54-95 55-95-55Z" fill="white" stroke="#7dd3fc" strokeWidth="1.5" />
        <path data-journey-draw pathLength="1" d="M105 232l95-54 95 54-95 55-95-55Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
        <path data-journey-draw pathLength="1" d="M105 208l95-54 95 54-95 55-95-55Z" fill="white" stroke="#0ea5e9" strokeWidth="1.5" />
        <path data-journey-draw pathLength="1" d="M200 207V96m0 53c-41 0-62-22-62-47 38-2 62 20 62 47Zm0-24c0-38 20-60 51-60 0 34-21 60-51 60Z" stroke="#0284c7" strokeWidth="2.5" />
        <circle data-journey-node cx="200" cy="208" r="7" fill="#0ea5e9" />
        <circle data-journey-node cx="102" cy="130" r="5" fill="#7dd3fc" />
        <circle data-journey-node cx="295" cy="170" r="7" fill="#38bdf8" />
      </>}
      {type === "globe" && <>
        <circle cx="200" cy="200" r="112" fill="white" stroke="#7dd3fc" strokeWidth="1.5" />
        <g stroke="#bae6fd" strokeWidth="1.5">
          <ellipse data-journey-draw pathLength="1" cx="200" cy="200" rx="54" ry="112" />
          <ellipse data-journey-draw pathLength="1" cx="200" cy="200" rx="91" ry="112" />
          <ellipse data-journey-draw pathLength="1" cx="200" cy="200" rx="112" ry="46" />
          <path data-journey-draw pathLength="1" d="M88 200h224M200 88v224" />
        </g>
        <path data-journey-draw pathLength="1" d="M116 142Q200 43 292 219M116 142Q132 262 242 283M242 283Q339 246 292 219" stroke="#0284c7" strokeWidth="2" />
        <path data-journey-draw pathLength="1" d="M64 239C38 133 284 83 330 143s-138 169-233 126" stroke="#38bdf8" strokeWidth="1.5" />
        {[[116, 142], [242, 283], [292, 219]].map(([x, y]) => <g key={x} data-journey-node><circle cx={x} cy={y} r="13" fill="#e0f2fe" /><circle cx={x} cy={y} r="5" fill="#0284c7" /></g>)}
      </>}
      {type === "systems" && <>
        <path data-journey-draw pathLength="1" d="M200 110v180M110 200h180M135 135l130 130m0-130L135 265" stroke="#7dd3fc" strokeWidth="2" />
        {[[200, 92, "DATA"], [106, 245, "ERP"], [294, 245, "AI"]].map(([x, y, label]) => <g key={label} data-journey-node>
          <rect x={x - 48} y={y - 37} width="96" height="74" rx="18" fill="white" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x={x - 39} y={y - 28} width="78" height="56" rx="12" fill="#f0f9ff" />
          <text x={x} y={y + 5} fill="#0369a1" textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="2">{label}</text>
        </g>)}
        <g data-journey-node><circle cx="200" cy="200" r="35" fill="#0ea5e9" /><path d="m188 200 8 8 17-18" stroke="white" strokeWidth="2.5" /></g>
        <circle cx="200" cy="200" r="141" stroke="#bae6fd" strokeDasharray="4 8" />
      </>}
      {type === "growth" && <>
        <path data-journey-draw pathLength="1" d="M81 294h247M90 294V112" stroke="#bae6fd" strokeWidth="1.5" />
        {[48, 83, 120, 165].map((height, i) => <rect key={height} data-journey-bar x={112 + i * 48} y={294 - height} width="30" height={height} rx="7" fill={i === 3 ? "#0ea5e9" : "#e0f2fe"} stroke={i === 3 ? "#0284c7" : "#7dd3fc"} />)}
        <path data-journey-draw pathLength="1" d="M98 224c62-3 77-60 126-67 47-7 53-54 88-69m-29 0h29v29" stroke="#0284c7" strokeWidth="2.5" />
        {[[98, 224], [224, 157], [312, 88]].map(([x, y]) => <circle key={x} data-journey-node cx={x} cy={y} r="5" fill="white" stroke="#0284c7" strokeWidth="2" />)}
      </>}
    </svg>
  );
}

export default function OurJourney() {
  const root = useRef(null);
  const navigate = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const section = root.current;
    const stage = section.querySelector("[data-journey-stage]");
    const track = section.querySelector("[data-journey-track]");
    const cards = [...section.querySelectorAll("[data-journey-card]")];
    const links = [...section.querySelectorAll("[data-journey-link]")];
    const header = document.querySelector("body > header");
    const media = gsap.matchMedia();
    let navigationTween;
    let frame;
    let disposed = false;
    let active = -1;
    const headerHeight = () => Math.ceil(header?.getBoundingClientRect().height || 0);
    const updateHeader = () => section.style.setProperty("--journey-header", `${headerHeight()}px`);
    const setActive = (index) => {
      if (index === active) return;
      active = index;
      section.dataset.activeMilestone = milestones[index].key;
      links.forEach((link, i) => {
        link.dataset.active = String(i === index);
        if (i === index) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      });
    };
    updateHeader();

    media.add({ all: "all", rail: "(min-width: 1024px) and (min-height: 800px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const { rail, reduced } = conditions;
      updateHeader();
      section.dataset.layout = rail && !reduced ? "rail" : "flow";
      setActive(0);
      if (reduced) return;

      gsap.from("[data-journey-heading-word]", { yPercent: 120, rotation: 6, opacity: 0, stagger: .12, duration: 1.15, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" } });
      gsap.from("[data-journey-intro]", { y: 24, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 82%", toggleActions: "play none none reverse" } });

      if (!rail) {
        cards.forEach((card) => {
          gsap.from(card, { y: 70, opacity: 0, rotationX: 8, transformPerspective: 1000, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 93%", toggleActions: "play none none reverse" } });
          gsap.from(card.querySelectorAll("[data-journey-copy]"), { y: 25, opacity: 0, stagger: .1, duration: .85, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 82%", toggleActions: "play none none reverse" } });
          gsap.fromTo(card.querySelector("[data-journey-art]"), { rotation: -9, scale: .88, y: 25 }, { rotation: 4, scale: 1.03, y: -12, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
          gsap.from(card.querySelectorAll("[data-journey-draw]"), { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.6, stagger: .08, ease: "power2.inOut", scrollTrigger: { trigger: card, start: "top 75%", toggleActions: "play none none reverse" } });
        });
        return;
      }

      const distance = () => Math.max(0, cards[cards.length - 1].offsetLeft - cards[0].offsetLeft);
      const offsets = () => cards.map((card) => Math.min(distance(), Math.max(0, card.offsetLeft - cards[0].offsetLeft)));
      const horizontal = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: {
        // Measure after the earlier Core Values pin, which uses priority -1.
        id: "journey-horizontal", refreshPriority: -2, trigger: stage, start: () => `top ${headerHeight()}px`, end: () => `+=${Math.max(distance(), window.innerHeight * 3)}`,
        pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          const position = self.progress * distance();
          const stops = offsets();
          let nearest = 0;
          stops.forEach((stop, index) => { if (Math.abs(stop - position) < Math.abs(stops[nearest] - position)) nearest = index; });
          setActive(nearest);
        },
      } });
      const trigger = horizontal.scrollTrigger;
      gsap.fromTo("[data-journey-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { refreshPriority: -3, trigger: stage, start: () => trigger.start, end: () => trigger.end, scrub: true, invalidateOnRefresh: true } });

      cards.forEach((card, index) => {
        const entry = { trigger: card, containerAnimation: horizontal, start: "left 92%", end: "left 40%", scrub: 1 };
        if (index > 0) {
          gsap.from(card.querySelectorAll("[data-journey-copy]"), { y: 70, opacity: .15, rotationX: -12, stagger: .1, ease: "none", scrollTrigger: entry });
          gsap.from(card.querySelector("[data-journey-art]"), { rotationY: -35, rotationZ: -12, scale: .72, opacity: .2, transformPerspective: 1000, ease: "none", scrollTrigger: entry });
        }
        gsap.fromTo(card.querySelector("[data-journey-year]"), { x: 25 }, { x: -55, ease: "none", scrollTrigger: { trigger: card, containerAnimation: horizontal, start: "left right", end: "right left", scrub: true } });
        gsap.to(card.querySelector("[data-journey-orbit]"), { rotation: 100, svgOrigin: "200 200", ease: "none", scrollTrigger: { trigger: card, containerAnimation: horizontal, start: "left right", end: "right left", scrub: 1 } });
        gsap.from(card.querySelectorAll("[data-journey-draw]"), { strokeDasharray: 1, strokeDashoffset: 1, stagger: .1, duration: 1.6, ease: "power2.inOut", scrollTrigger: index === 0 ? { trigger: stage, start: "top 75%", toggleActions: "play none none reverse" } : { trigger: card, containerAnimation: horizontal, start: "left 80%", toggleActions: "play none none reverse" } });
        gsap.from(card.querySelectorAll("[data-journey-node], [data-journey-bar]"), { scale: 0, transformOrigin: "50% 100%", stagger: .12, duration: .9, ease: "back.out(1.7)", scrollTrigger: index === 0 ? { trigger: stage, start: "top 70%", toggleActions: "play none none reverse" } : { trigger: card, containerAnimation: horizontal, start: "left 75%", toggleActions: "play none none reverse" } });
      });

      navigate.current = (index) => {
        navigationTween?.kill();
        const target = gsap.utils.clamp(trigger.start + 1, trigger.end - 1, trigger.start + offsets()[index] / distance() * (trigger.end - trigger.start));
        navigationTween = gsap.to(window, { scrollTo: { y: target, autoKill: true }, duration: 1.3, ease: "power3.inOut", onComplete: () => cards[index].focus({ preventScroll: true }) });
      };
      return () => { navigate.current = null; navigationTween?.kill(); };
    }, section);

    const refreshHeader = () => { if (disposed) return; cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { updateHeader(); ScrollTrigger.refresh(); }); };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refreshHeader);
    if (header) observer?.observe(header);
    document.fonts.ready.then(refreshHeader);
    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(frame);
      navigationTween?.kill();
      navigate.current = null;
      media.revert();
      delete section.dataset.layout;
    };
  }, []);

  return (
    <section ref={root} id="our-journey" aria-labelledby="journey-heading" className={`${body.className} group/journey relative bg-sky-50 text-sky-950`}>
      <div className={`${container} grid gap-7 pt-16 pb-10 sm:pt-24 sm:pb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16`}>
        <div>
          <p data-journey-intro className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[.2em] text-sky-600 uppercase"><span className="size-1.5 rounded-full bg-sky-500" />Always moving forward</p>
          <h2 id="journey-heading" className={`${display.className} text-[clamp(48px,7.5vw,112px)] leading-[.95] font-medium tracking-[-.065em]`}>
            <span className="mr-[.2em] inline-block overflow-hidden pb-[.1em] align-bottom"><span data-journey-heading-word className="inline-block">Our</span></span>
            <span className="inline-block overflow-hidden pb-[.1em] align-bottom text-sky-500"><span data-journey-heading-word className="inline-block">Journey</span></span>
          </h2>
        </div>
        <div data-journey-intro className="max-w-md lg:pb-3 lg:justify-self-end">
          <p className="text-lg leading-snug font-medium tracking-[-.025em] sm:text-2xl">A small beginning.<br />A bigger horizon.</p>
          <p className="mt-3 text-sm leading-relaxed text-sky-800/70">Key milestones in Zylo’s growth and evolution</p>
        </div>
      </div>

      <div data-journey-stage className="flex flex-col justify-center pb-16 group-data-[layout=rail]/journey:h-[calc(100svh_-_var(--journey-header,80px))] group-data-[layout=rail]/journey:py-5 sm:pb-24">
        <div data-journey-viewport className={`${container} group-data-[layout=rail]/journey:overflow-visible`}>
          <div className="group-data-[layout=rail]/journey:overflow-clip group-data-[layout=rail]/journey:[clip-path:inset(-12px_-100vw_-12px_0)]">
            <div data-journey-track className="relative grid gap-5 md:grid-cols-2 group-data-[layout=rail]/journey:flex group-data-[layout=rail]/journey:gap-7">
              {milestones.map((milestone) => (
                <article key={milestone.key} id={`journey-${milestone.key}`} data-journey-card tabIndex={-1} aria-labelledby={`journey-title-${milestone.key}`} className="relative isolate flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[24px] border border-sky-200/70 bg-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500 group-data-[layout=rail]/journey:h-[calc(100svh_-_var(--journey-header,80px)_-_116px)] group-data-[layout=rail]/journey:min-h-[480px] group-data-[layout=rail]/journey:w-[min(1120px,83vw)] group-data-[layout=rail]/journey:shrink-0 sm:rounded-[32px]">
                  <div className="relative flex items-center justify-between gap-4 border-b border-sky-100 px-6 py-4 sm:px-8 lg:px-10">
                    <p className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[.16em] text-sky-700 uppercase"><span className="size-1.5 rounded-full bg-sky-400" />{milestone.label}</p>
                    <span className="text-sky-400" aria-hidden="true">↗</span>
                  </div>
                  <div className="relative flex flex-1 flex-col px-6 pt-7 pb-6 group-data-[layout=rail]/journey:grid group-data-[layout=rail]/journey:grid-cols-[1.1fr_1fr] group-data-[layout=rail]/journey:items-center group-data-[layout=rail]/journey:gap-6 sm:px-8 sm:pt-9 sm:pb-8 lg:px-10 xl:px-12">
                    <div className="relative z-10 min-w-0">
                      <p data-journey-year aria-label={`Year ${milestone.year}`} className={`${display.className} mb-5 text-[clamp(64px,8.5vw,136px)] leading-[.85] font-medium tracking-[-.07em] text-sky-200 group-data-[layout=rail]/journey:mb-6`}>{milestone.year}</p>
                      <h3 id={`journey-title-${milestone.key}`} data-journey-copy className={`${display.className} max-w-[470px] text-[clamp(28px,3.2vw,49px)] leading-[1.06] font-medium tracking-[-.045em]`}>{milestone.title}</h3>
                      <p data-journey-copy className="mt-4 max-w-[400px] text-sm leading-[1.85] text-sky-900/70 sm:text-[15px]">{milestone.text}</p>
                      <ul data-journey-copy aria-label="Milestone highlights" className="mt-5 flex flex-wrap gap-2 sm:mt-6">{milestone.tags.map((tag) => <li key={tag} className="rounded-full border border-sky-100 bg-sky-50/70 px-3 py-1.5 text-[10px] leading-4 font-medium text-sky-700 sm:text-[11px]">{tag}</li>)}</ul>
                    </div>
                    <div className="relative mx-auto mt-6 w-full max-w-[270px] group-data-[layout=rail]/journey:mt-0 group-data-[layout=rail]/journey:max-w-[390px] sm:max-w-[300px]">
                      <div data-journey-art className="aspect-square w-full"><JourneyArt type={milestone.art} /></div>
                      <p className="mt-2 text-center text-[9px] font-medium tracking-[.14em] text-sky-600 uppercase sm:mt-4">{milestone.caption}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className={`${container} mt-7 hidden group-data-[layout=rail]/journey:block`}>
          <div className="relative h-px overflow-hidden bg-sky-200"><div data-journey-progress className="absolute inset-0 origin-left bg-sky-500" /></div>
          <nav aria-label="Journey milestones" className="mt-3 grid grid-cols-4 gap-5">
            {milestones.map((milestone, index) => <a key={milestone.key} href={`#journey-${milestone.key}`} data-journey-link data-active={index === 0 ? "true" : "false"} aria-current={index === 0 ? "step" : undefined} onClick={(event) => { if (navigate.current) { event.preventDefault(); navigate.current(index); } }} className="group/link flex min-h-11 items-center gap-3 rounded-sm text-sky-700/50 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 data-[active=true]:text-sky-700 motion-reduce:transition-none"><span className={`${display.className} text-xl font-medium tracking-[-.04em]`}>{milestone.year}</span><span className="text-[11px] font-medium">{milestone.title}</span><span className="ml-auto text-sky-500 opacity-0 transition-opacity group-data-[active=true]/link:opacity-100" aria-hidden="true">↗</span></a>)}
          </nav>
        </div>
      </div>
    </section>
  );
}
