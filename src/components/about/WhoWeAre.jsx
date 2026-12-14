"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

const scenes = [
  { label: "Who we are", kicker: "The connected enterprise", title: ["Your business.", "Working as one."], description: "At Zylo, we sit at the intersection of ERP, analytics, and automation. Our work goes beyond system deployment—we design solutions that improve visibility, control, and operational efficiency across the organization." },
  { label: "Our story", kicker: "From insight to impact", title: ["It started with data.", "It grew into more."], description: "We started with analytics and reporting, helping businesses understand their data. Over time, we expanded into full-scale ERP implementations and AI-powered automation, enabling end-to-end transformation from data capture to decision-making." },
  { label: "Our focus", kicker: "Four disciplines. One direction.", title: ["Built to connect.", "Designed to work."], focus: ["ERP systems that unify business processes", "Data platforms that enable informed decisions", "AI-driven automation for efficiency gains", "Integration services for connected ecosystems"] },
  { label: "Our world", kicker: "Local roots. Global perspective.", title: ["Born in Bangladesh.", "Built for the world."], description: "Founded in 2024 and headquartered in Bangladesh, Zylo works with clients globally, partnering with system integrators and service providers to deliver scalable, business-first digital transformation." },
];

function SceneVisual({ index }) {
  return (
    <svg viewBox="0 0 640 480" fill="none" className="h-full w-full overflow-visible" aria-hidden="true">
      <circle cx="330" cy="240" r="190" fill="#e0f2fe" fillOpacity=".7" />
      <circle cx="330" cy="240" r="215" stroke="#bae6fd" strokeDasharray="3 10" />
      <path d="M100 240h460M330 20v440" stroke="#bae6fd" strokeOpacity=".6" />
      {index === 0 && <>
        <g data-visual-part className="drop-shadow-[0_18px_20px_#0284c71a]">
          <path d="m170 277 150-84 150 84-150 86-150-86Z" fill="#bae6fd" stroke="#7dd3fc" />
          <path d="m170 257 150-84 150 84-150 86-150-86Z" fill="white" stroke="#7dd3fc" />
          <path d="m170 237 150-84 150 84-150 86-150-86Z" fill="#f0f9ff" stroke="#38bdf8" />
          <path d="m259 237 61-35 61 35-61 35-61-35Z" fill="#0ea5e9" />
          <text x="320" y="244" textAnchor="middle" fill="white" fontSize="19" fontWeight="600">ZYLO</text>
        </g>
        <g data-visual-part><path d="M208 216v-83h-53m277 83v-83h53M320 321v63" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 5" /><circle cx="155" cy="133" r="5" fill="#0ea5e9" /><circle cx="485" cy="133" r="5" fill="#0ea5e9" /><circle cx="320" cy="384" r="5" fill="#0ea5e9" /></g>
        <g data-visual-part fill="#0369a1" fontSize="14" fontWeight="500" fontFamily="monospace"><text x="114" y="112">ERP</text><text x="464" y="112">DATA</text><text x="320" y="416" textAnchor="middle">AI + AUTOMATION</text></g>
      </>}
      {index === 1 && <>
        <path d="M100 338c110 0 110-104 220-104s110-104 220-104" stroke="#7dd3fc" strokeWidth="3" />
        {[{x:150,y:327,label:"ANALYTICS",n:"01"},{x:325,y:231,label:"ERP",n:"02"},{x:500,y:139,label:"AI",n:"03"}].map(({x,y,label,n})=><g key={label} data-visual-part className="drop-shadow-[0_12px_15px_#0284c71a]"><rect x={x-53} y={y-44} width="106" height="88" rx="16" fill="white" stroke="#7dd3fc" /><text x={x} y={y+3} textAnchor="middle" fontSize="31" fontWeight="500" fill="#0ea5e9">{n}</text><text x={x} y={y+70} textAnchor="middle" fontSize="11" letterSpacing="2" fill="#0369a1" fontFamily="monospace">{label}</text></g>)}
        <g data-visual-part><path d="m530 101 10 29-30 7" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><text x="115" y="100" fill="#7dd3fc" fontSize="58" fontWeight="500" letterSpacing="-3">2024 →</text></g>
      </>}
      {index === 2 && <>
        <path d="M224 151h192v178H224zM224 151l192 178m0-178L224 329" stroke="#7dd3fc" strokeWidth="2" />
        {[{x:140,y:80,label:"ERP",n:"01"},{x:350,y:80,label:"DATA",n:"02"},{x:140,y:270,label:"AI",n:"03"},{x:350,y:270,label:"INTEGRATION",n:"04"}].map(({x,y,label,n})=><g data-visual-part key={label} className="drop-shadow-[0_14px_18px_#0284c714]"><rect x={x} y={y} width="150" height="130" rx="18" fill="white" stroke="#7dd3fc" /><text x={x+20} y={y+32} fill="#7dd3fc" fontSize="13" fontFamily="monospace">{n}</text><path d={`M${x+55} ${y+48}h40v32h-40zM${x+65} ${y+38}v10m20-10v10m-20 32v10m20-10v10`} stroke="#0ea5e9" strokeWidth="2" /><text x={x+75} y={y+109} textAnchor="middle" fill="#0369a1" fontSize="11" letterSpacing="1" fontFamily="monospace">{label}</text></g>)}
      </>}
      {index === 3 && <>
        <g data-visual-part stroke="#38bdf8" strokeWidth="1.5"><circle cx="320" cy="223" r="153" fill="white" fillOpacity=".7" /><ellipse cx="320" cy="223" rx="76" ry="153" /><ellipse cx="320" cy="223" rx="125" ry="153" /><ellipse cx="320" cy="223" rx="153" ry="56" /><path d="M167 223h306M320 70v306" /></g>
        <g data-visual-part><path d="M105 290C135 64 499 51 555 225" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 7" /><circle cx="424" cy="184" r="18" fill="#0ea5e9" fillOpacity=".13" /><circle cx="424" cy="184" r="6" fill="#0284c7" /><path d="M424 184h91v65" stroke="#0284c7" strokeWidth="1.5" /><rect x="414" y="249" width="164" height="40" rx="20" fill="white" stroke="#7dd3fc" /><text x="496" y="274" textAnchor="middle" fill="#0369a1" fontSize="12" fontFamily="monospace">BANGLADESH</text><circle cx="105" cy="290" r="5" fill="#0284c7" /><circle cx="555" cy="225" r="5" fill="#0284c7" /></g>
        <g data-visual-part><text x="150" y="432" fill="#0284c7" fontSize="51" fontWeight="500" letterSpacing="-2">2024</text><text x="322" y="414" fill="#0369a1" fontSize="12" fontFamily="monospace">FOUNDED IN BANGLADESH</text><text x="322" y="435" fill="#648ca6" fontSize="12">Working with clients globally.</text></g>
      </>}
    </svg>
  );
}

export default function WhoWeAre() {
  const root = useRef(null);
  const navigate = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const section = root.current;
    const stage = section.querySelector("[data-story-stage]");
    const panels = [...section.querySelectorAll("[data-story-panel]")];
    const buttons = [...section.querySelectorAll("[data-story-step]")];
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    let navigationTween;
    let activeIndex = 0;
    const header = document.querySelector("body > header");
    const headerHeight = () => Math.ceil(header?.getBoundingClientRect().height || 0);
    const updateHeader = () => section.style.setProperty("--story-header", `${headerHeight()}px`);
    updateHeader();

    const setActive = (index) => {
      if (index === activeIndex) return;
      activeIndex = index;
      section.dataset.scene = String(index);
      section.querySelector("[data-story-counter]").textContent = `0${index + 1}`;
      panels.forEach((panel, i) => { panel.inert = i !== index; panel.setAttribute("aria-hidden", String(i !== index)); });
      buttons.forEach((button, i) => {
        button.dataset.active = String(i === index);
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    };

    media.add({ all: "all", wide: "(min-width: 768px)", desktop: "(min-width: 1024px)", compact: "(max-height: 700px)", narrow: "(max-width: 420px)", reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      updateHeader();
      const reduced = context.conditions.reduced;
      const available = window.innerHeight - headerHeight();
      const canPin = stage.offsetHeight <= available + 3;
      gsap.set(panels, { autoAlpha: 0, y: 0 });
      gsap.set(panels[0], { autoAlpha: 1 });
      let trigger;
      let timeline;
      let stops = [.125, .375, .625, .875];
      const showInstant = (index) => { gsap.set(panels, { autoAlpha: 0, y: 0 }); gsap.set(panels[index], { autoAlpha: 1 }); gsap.set("[data-story-progress]", { scaleX: (index + 1) / 4 }); setActive(index); };

      if (canPin) {
        if (reduced) {
          trigger = ScrollTrigger.create({ id: "who-we-are-story", trigger: stage, pin: true, start: () => `top top+=${headerHeight()}`, end: () => `+=${Math.round(window.innerHeight * 3.6)}`, invalidateOnRefresh: true, onUpdate: (self) => showInstant(Math.min(3, Math.floor(self.progress * 4))) });
        } else {
          timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });
          const changes = [];
          const centers = [.4];
          timeline.to({}, { duration: .85 });
          for (let index = 1; index < panels.length; index++) {
            const at = timeline.duration();
            timeline.to(panels[index - 1], { autoAlpha: 0, y: -28, duration: .4 }, at);
            timeline.fromTo(panels[index], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .5 }, at + .24);
            timeline.fromTo(panels[index].querySelectorAll("[data-visual-part]"), { y: 22, opacity: .4 }, { y: 0, opacity: 1, duration: .55, stagger: .045 }, at + .24);
            changes.push(at + .36);
            timeline.to({}, { duration: .85 });
            centers.push(timeline.duration() - .4);
          }
          stops = centers.map((time) => time / timeline.duration());
          timeline.eventCallback("onUpdate", () => setActive(changes.filter((time) => timeline.time() >= time).length));
          trigger = ScrollTrigger.create({ id: "who-we-are-story", trigger: stage, pin: true, start: () => `top top+=${headerHeight()}`, end: () => `+=${Math.round(window.innerHeight * 3.6)}`, animation: timeline, scrub: .7, invalidateOnRefresh: true, anticipatePin: 1 });
          gsap.fromTo("[data-story-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: stage, start: () => trigger.start, end: () => trigger.end, scrub: .4, invalidateOnRefresh: true } });
        }
      }

      section.dataset.pinned = String(canPin);
      navigate.current = (index) => {
        navigationTween?.kill();
        if (!trigger) { showInstant(index); return; }
        navigationTween = gsap.to(window, { scrollTo: { y: trigger.start + (trigger.end - trigger.start) * stops[index], autoKill: true }, duration: reduced ? 0 : .8, ease: "power2.inOut" });
      };
      return () => { navigationTween?.kill(); navigate.current = null; setActive(0); };
    }, section);

    const refresh = () => { updateHeader(); cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); }); };
    const observer = new ResizeObserver(refresh);
    if (header) observer.observe(header);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); navigationTween?.kill(); media.revert(); };
  }, []);

  return (
    <section ref={root} id="who-we-are" aria-labelledby="who-we-are-heading" data-scene="0" className="group/story relative scroll-mt-24 border-y border-sky-100 bg-white font-sans text-sky-950">
      <h2 id="who-we-are-heading" className="sr-only">Who we are</h2>
      <div data-story-stage className="relative isolate flex min-h-[calc(100svh_-_var(--story-header,80px))] flex-col overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_45%,#e0f2fe_0%,#f0f9ff_30%,white_68%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-3/5 opacity-[.12] [mask-image:linear-gradient(to_right,transparent,black)]" aria-hidden="true"><Image src="/image/about-who-we-are.webp" alt="" fill sizes="100vw" className="object-cover" /></div>

        <div className="mx-auto flex w-[calc(100%_-_40px)] max-w-[1440px] items-center justify-between gap-4 border-b border-sky-100 py-4 sm:w-[calc(100%_-_64px)] sm:py-5 lg:w-[calc(100%_-_112px)] [@media(max-height:700px)]:py-3">
          <p className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[.18em] text-sky-700 uppercase"><span className="size-1.5 rounded-full bg-sky-400" />Inside Zylo<span className="hidden font-normal tracking-normal text-sky-400 sm:inline">/ Who we are</span></p>
          <p className="font-mono text-[10px] tracking-[.13em] text-sky-400" aria-hidden="true"><span data-story-counter className="text-sky-700">01</span> / 04</p>
        </div>

        <div className="mx-auto grid w-[calc(100%_-_40px)] max-w-[1440px] flex-1 items-center py-6 sm:w-[calc(100%_-_64px)] sm:py-8 lg:w-[calc(100%_-_112px)] [@media(max-height:700px)]:py-3">
          {scenes.map(({ label, kicker, title, description, focus }, index) => (
            <article key={label} id={`zylo-story-${index}`} data-story-panel aria-hidden={index !== 0} inert={index !== 0} aria-labelledby={`zylo-story-title-${index}`} className={`col-start-1 row-start-1 grid min-w-0 items-center gap-3 md:grid-cols-[1fr_1fr] md:gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 ${index === 0 ? "" : "invisible opacity-0"}`}>
              <div className="min-w-0">
                <p className="mb-3 text-[9px] font-semibold tracking-[.16em] text-sky-600 uppercase sm:mb-5 sm:text-[10px] [@media(max-height:700px)]:mb-2">{kicker}</p>
                <h3 id={`zylo-story-title-${index}`} className="text-[clamp(28px,7.5vw,42px)] leading-[1.05] font-medium tracking-[-.055em] md:text-[clamp(34px,4.4vw,70px)] [@media(max-height:700px)]:text-[28px] md:[@media(max-height:700px)]:text-[36px]">{title[0]}<br /><span className="text-sky-500">{title[1]}</span></h3>
                {description && <p className="mt-4 max-w-[540px] text-[12px] leading-[1.8] text-[#52758b] sm:mt-6 sm:text-sm sm:leading-[1.9] lg:text-[15px] [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:text-xs [@media(max-height:700px)]:leading-[1.75]">{description}</p>}
                {focus && <ul className="mt-4 max-w-[540px] space-y-2 sm:mt-6 sm:space-y-3 [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:space-y-1.5">{focus.map((item) => <li key={item} className="flex items-start gap-2.5 text-xs leading-5 text-[#52758b] sm:text-sm sm:leading-6 [@media(max-height:700px)]:text-xs [@media(max-height:700px)]:leading-5"><svg className="mt-1 size-3.5 shrink-0 text-sky-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>{item}</li>)}</ul>}
              </div>
              <div data-story-visual className="mx-auto h-[clamp(150px,26svh,240px)] w-full max-w-[640px] md:h-auto md:aspect-[4/3] md:max-h-[480px] [@media(max-height:700px)]:h-[115px] md:[@media(max-height:700px)]:h-[260px]">
                <SceneVisual index={index} />
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto w-[calc(100%_-_40px)] max-w-[1440px] pb-4 sm:w-[calc(100%_-_64px)] sm:pb-5 lg:w-[calc(100%_-_112px)] [@media(max-height:700px)]:pb-3">
          <div className="mb-3 flex items-center justify-between gap-3 text-[9px] text-[#7298ad] [@media(max-height:700px)]:mb-2"><p className="group-data-[pinned=false]/story:hidden">Scroll to discover<span className="ml-2 inline-block text-sky-500" aria-hidden="true">↓</span></p><p className="hidden group-data-[pinned=false]/story:block">Explore our story</p><span>Technology. Connected to your business.</span></div>
          <div className="h-px bg-sky-100" aria-hidden="true"><div data-story-progress className="h-full origin-left bg-sky-400" /></div>
          <nav aria-label="About Zylo chapters" className="grid grid-cols-4 gap-1 pt-2 sm:gap-3">
            {scenes.map(({ label }, index) => <button key={label} type="button" data-story-step data-active={index === 0 ? "true" : "false"} aria-current={index === 0 ? "step" : undefined} aria-controls={`zylo-story-${index}`} onClick={() => navigate.current?.(index)} className="flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg px-1 py-2 text-[9px] font-medium text-[#7298ad] transition-colors hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 data-[active=true]:bg-sky-50 data-[active=true]:text-sky-700 motion-reduce:transition-none sm:justify-start sm:px-3 sm:text-xs"><span className="hidden font-mono text-[9px] text-sky-400 min-[480px]:inline">0{index + 1}</span>{label}</button>)}
          </nav>
        </div>
      </div>
    </section>
  );
}
