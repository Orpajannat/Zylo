"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--rs-display" });
const body = Inter({ subsets: ["latin"], variable: "--rs-body" });

// Descriptions retained from the original section.
const HURDLES = [
  {
    title: "Unstructured or Analog Data",
    short: "Digitize records",
    text: "Many organizations still rely on paper files or inconsistent spreadsheets. Zylo applies OCR technology to digitize and structure historical records. This creates a dependable foundation for modern analytics while allowing legacy data to contribute to current planning and growth.",
    image: "/image/resolving/digitize-records.webp",
    alt: "Paper records scanned into structured, illuminated digital documents",
    signal: "OCR digitization",
    solution: "From paper records to usable data",
    steps: ["Digitize historical documents with OCR.", "Structure records into consistent datasets.", "Create a reliable foundation for analytics and planning."],
  },
  {
    title: "Fragmented Business Systems",
    short: "Connect systems",
    text: "Disconnected tools leave teams working from different versions of the truth. Zylo connects finance, sales, and operations on a single ERP foundation so every department shares one reliable data environment.",
    image: "/image/resolving/connect-systems.webp",
    alt: "Separate enterprise modules connected to a shared central data core",
    signal: "Connected ERP",
    solution: "One connected business environment",
    steps: ["Connect finance, sales, and operations.", "Align workflows on a shared ERP foundation.", "Give departments a consistent view of their data."],
  },
  {
    title: "Lack of Predictive Insight",
    short: "Predict outcomes",
    text: "Static reports only explain what already happened. Zylo applies AI-driven analytics to turn historical data into forward-looking signals for planning and forecasting.",
    image: "/image/resolving/predict-outcomes.webp",
    alt: "Data particles becoming a clear, rising forecast trajectory",
    signal: "Predictive signals",
    solution: "Move from hindsight to foresight",
    steps: ["Bring relevant historical data together.", "Apply AI-driven analysis to identify patterns.", "Turn those patterns into planning and forecasting signals."],
  },
  {
    title: "Poor Digital User Experience",
    short: "Improve experience",
    text: "Clumsy internal tools slow teams down and hide valuable information. Zylo designs clear, intuitive interfaces so people can find and act on the data they need.",
    image: "/image/resolving/improve-experience.webp",
    alt: "A clear, organized glass interface with a cyan interaction ripple",
    signal: "Intuitive interfaces",
    solution: "Make useful information easy to reach",
    steps: ["Understand how teams find and use information.", "Design clear navigation and intuitive interfaces.", "Help people act on the data that matters to their work."],
  },
  {
    title: "Complex Organizational Reporting",
    short: "Simplify reporting",
    text: "Manual, multi-source reporting delays decisions. Zylo builds interactive dashboards on automated ETL pipelines, giving leaders consistent, real-time reporting.",
    image: "/image/resolving/simplify-reporting.webp",
    alt: "Multiple data streams consolidated into one organized analytical display",
    signal: "Unified reporting",
    solution: "A clearer view of business performance",
    steps: ["Bring reporting sources into automated ETL pipelines.", "Organize key information in interactive dashboards.", "Give leaders consistent reporting for timely decisions."],
  },
];

const NODES = [
  { x: 50, y: 8 },
  { x: 89.94, y: 37.02 },
  { x: 74.69, y: 83.98 },
  { x: 25.31, y: 83.98 },
  { x: 10.06, y: 37.02 },
];
const CIRCUMFERENCE = 2 * Math.PI * 168;

function Arrow({ back = false, className = "size-4" }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M15 10H5m5-5-5 5 5 5" : "M5 10h10m-5-5 5 5-5 5"} />
    </svg>
  );
}

export default function Resolving() {
  const root = useRef(null);
  const scene = useRef(null);
  const dialog = useRef(null);
  const popupOpener = useRef(null);
  const tracker = useRef(null);
  const scrollControl = useRef(null);
  const arcAnimation = useRef(null);
  const active = useRef(0);
  const manual = useRef(false);
  const progress = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualMode, setManualMode] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const activate = useCallback((index) => {
    const next = ((index % HURDLES.length) + HURDLES.length) % HURDLES.length;
    if (active.current === next) return;
    active.current = next;
    setActiveIndex(next);
  }, []);

  const select = (index) => {
    manual.current = true;
    setManualMode(true);
    activate(index);
  };

  const onChoiceKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % HURDLES.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + HURDLES.length - 1) % HURDLES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = HURDLES.length - 1;
    else return;
    event.preventDefault();
    select(next);
    event.currentTarget.closest("[data-rs-nav]").querySelectorAll("[data-rs-choice]")[next].focus({ preventScroll: true });
  };

  const toggleFollow = () => {
    manual.current = !manual.current;
    setManualMode(manual.current);
    if (manual.current) scrollControl.current?.pause();
    else if (scrollControl.current) scrollControl.current.sync(true);
    else activate(Math.min(HURDLES.length - 1, Math.floor(progress.current * HURDLES.length)));
  };

  const openSolution = (event) => {
    manual.current = true;
    setManualMode(true);
    popupOpener.current = event.currentTarget;
    setPopupOpen(true);
  };

  useLayoutEffect(() => {
    const el = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panels = [...el.querySelectorAll(".rs-copy-panel")];
    const images = [...el.querySelectorAll(".rs-image-layer")];
    const duration = reduced ? 0 : 0.5;
    const animations = [
      gsap.to(panels.filter((_, i) => i !== activeIndex), { autoAlpha: 0, y: -6, duration: reduced ? 0 : 0.3, overwrite: true }),
      gsap.fromTo(panels[activeIndex], { autoAlpha: reduced ? 1 : 0, y: reduced ? 0 : 8 }, { autoAlpha: 1, y: 0, duration, delay: reduced ? 0 : 0.05, ease: "power2.out", overwrite: true }),
      gsap.to(images, { opacity: (i) => i === activeIndex ? 1 : 0, duration: reduced ? 0 : 0.75, ease: "power1.inOut", overwrite: true }),
      gsap.fromTo(images[activeIndex], { scale: reduced ? 1 : 1.025 }, { scale: 1, duration: reduced ? 0 : 0.9, ease: "power2.out", overwrite: "auto" }),
      gsap.to(el.querySelectorAll(".rs-ray"), { opacity: (i) => i === activeIndex ? 0.6 : 0.08, duration, overwrite: true }),
    ];
    if (manual.current || reduced) {
      scrollControl.current?.pause();
      arcAnimation.current = gsap.to(el.querySelector(".rs-progress-circle"), {
        strokeDashoffset: CIRCUMFERENCE * (1 - (activeIndex + 1) / HURDLES.length),
        duration: reduced ? 0 : 0.8,
        ease: "power2.out",
        overwrite: "auto",
      });
      animations.push(arcAnimation.current);
    }
    return () => animations.forEach((animation) => animation.kill());
  }, [activeIndex]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (popupOpen) {
      gsap.set(panel, { visibility: "visible" });
      if (!panel.open) panel.showModal();
      const tween = gsap.fromTo(panel, { opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : 0.97 }, {
        opacity: 1, y: 0, scale: 1, duration: reduced ? 0 : 0.35, ease: "power3.out", overwrite: true,
      });
      panel.querySelector("button").focus({ preventScroll: true });
      return () => tween.kill();
    }
    if (panel.open) {
      const tween = gsap.to(panel, {
        opacity: 0, y: reduced ? 0 : 10, scale: reduced ? 1 : 0.98, duration: reduced ? 0 : 0.2, overwrite: true,
        onComplete: () => {
          panel.close();
          popupOpener.current?.focus({ preventScroll: true });
        },
      });
      return () => tween.kill();
    }
  }, [popupOpen]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const sceneNode = scene.current;
    const mm = gsap.matchMedia(el);

    mm.add("(prefers-reduced-motion: no-preference)", (context, contextSafe) => {
      // const loops = [
      //   gsap.to(".rs-spin-slow", { rotation: 360, svgOrigin: "200 200", duration: 42, repeat: -1, ease: "none", paused: true }),
      //   gsap.to(".rs-spin-reverse", { rotation: -360, svgOrigin: "200 200", duration: 65, repeat: -1, ease: "none", paused: true }),
      //   gsap.fromTo(".rs-pulse", { scale: 0.95, opacity: 0.6 }, { scale: 1.14, opacity: 0, duration: 2.8, repeat: -1, ease: "power1.out", paused: true }),
      //   gsap.to(".rs-core-motion", { y: -4, scale: 1.035, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
      //   gsap.to(".rs-ambient", { x: 24, y: -20, scale: 1.1, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
      // ];
      let visible = false;
      const syncMotion = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
      const visibility = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        syncMotion();
      });
      visibility.observe(el);
      document.addEventListener("visibilitychange", syncMotion);

      gsap.from(".rs-intro", { autoAlpha: 0, y: 24, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      gsap.from(".rs-orbit", { autoAlpha: 0, scale: 0.94, y: 20, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sceneNode, start: "top 92%", once: true } });
      gsap.from(".rs-topic-button", { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ".rs-topic-nav", start: "top 96%", once: true } });

      const playhead = { value: 0 };
      const progressCircle = el.querySelector(".rs-progress-circle");
      const arcTo = gsap.quickTo(progressCircle, "strokeDashoffset", { duration: 0.4, ease: "power2.out" });
      if (manual.current) gsap.set(progressCircle, { strokeDashoffset: CIRCUMFERENCE * (1 - (active.current + 1) / HURDLES.length) });
      const renderProgress = (force = false) => {
        const value = gsap.utils.clamp(0, 1, playhead.value);
        progress.current = value;
        if (manual.current) return;
        const arcStart = force || arcAnimation.current ? parseFloat(gsap.getProperty(progressCircle, "strokeDashoffset")) : undefined;
        arcAnimation.current?.kill();
        arcAnimation.current = null;
        arcTo(CIRCUMFERENCE * (1 - (1 + value * (HURDLES.length - 1)) / HURDLES.length), arcStart);
        const next = Math.min(HURDLES.length - 1, Math.floor(value * HURDLES.length));
        // A small buffer prevents alternating topics at a scroll boundary.
        if (!force && next > active.current && value < next / HURDLES.length + 0.012) return;
        if (!force && next < active.current && value > (next + 1) / HURDLES.length - 0.012) return;
        activate(next);
      };
      scrollControl.current = { sync: renderProgress, pause: () => arcTo.tween.pause() };
      const siteHeader = document.querySelector("body > header");
      let frame;
      let resizeTimer;
      let scrollAnimation;
      let geometry;
      const resize = contextSafe(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;
        const headerHeight = Math.ceil(siteHeader?.getBoundingClientRect().height || 0);
        const measured = [viewportWidth, viewportHeight, sceneNode.offsetHeight, sceneNode.scrollHeight, headerHeight];
        if (geometry && measured.every((value, i) => Math.abs(value - geometry[i]) < 1)) return;
        tracker.current?.kill();
        scrollAnimation?.kill();
        tracker.current = null;
        const height = sceneNode.offsetHeight;
        geometry = [viewportWidth, viewportHeight, height, sceneNode.scrollHeight, headerHeight];
        const pin = viewportWidth >= 1024 && height + headerHeight + 32 <= viewportHeight;
        el.dataset.layout = pin ? "pinned" : "flow";
        scrollAnimation = gsap.fromTo(playhead, { value: 0 }, {
          value: 1,
          duration: 1,
          ease: "none",
          paused: true,
          immediateRender: false,
          onUpdate: renderProgress,
        });
        tracker.current = ScrollTrigger.create({
          id: "resolving-explorer",
          trigger: pin ? sceneNode : el,
          start: pin ? () => "top top+=" + Math.max(Math.ceil(siteHeader?.getBoundingClientRect().height || 0) + 16, window.innerHeight - sceneNode.offsetHeight - 16) : "top 75%",
          end: pin ? () => "+=" + Math.round(sceneNode.offsetHeight * 1.35) : "bottom 35%",
          pin: pin ? sceneNode : false,
          animation: scrollAnimation,
          scrub: 0.9,
          anticipatePin: pin ? 1 : 0,
          invalidateOnRefresh: true,
          onRefresh: (self) => { scrollAnimation.progress(self.progress); },
        });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
      const scheduleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(resize);
        }, 120);
      };
      resize();
      const observer = new ResizeObserver(scheduleResize);
      observer.observe(sceneNode);
      observer.observe(el.querySelector(".rs-panels"));
      observer.observe(el.querySelector("header"));
      if (siteHeader) observer.observe(siteHeader);
      window.addEventListener("resize", scheduleResize);
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(resizeTimer);
        visibility.disconnect();
        observer.disconnect();
        window.removeEventListener("resize", scheduleResize);
        document.removeEventListener("visibilitychange", syncMotion);
        tracker.current = null;
        scrollControl.current = null;
        delete el.dataset.layout;
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el.querySelector(".rs-progress-circle"), { strokeDashoffset: CIRCUMFERENCE * (1 - (active.current + 1) / HURDLES.length) });
    });

    return () => mm.revert();
  }, [activate]);

  const selected = HURDLES[activeIndex];

  return (
    <section
      ref={root}
      id="resolving"
      aria-labelledby="rs-heading"
      className={[display.variable, body.variable, "relative overflow-x-clip bg-[#081D35] py-12 font-[family-name:var(--rs-body)] text-white sm:py-14 lg:py-16"].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="rs-ambient absolute -left-40 top-1/3 size-96 rounded-full bg-[#00AEEF]/15 blur-[100px]" />
        <span className="rs-ambient absolute -right-40 bottom-10 size-96 rounded-full bg-[#17508F]/25 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <div className="container relative mx-auto min-w-0 px-4 sm:px-6">
        <header className="rs-intro grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14">
          <div className="min-w-0">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#68D5FF]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#00AEEF]" />
              From challenge to clarity
            </p>
            <h2 id="rs-heading" className="max-w-[24ch] font-[family-name:var(--rs-display)] text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-tight [overflow-wrap:anywhere]">
              Resolving Critical Hurdles as a <span className="text-[#55CCF7]">Data Solution Company</span>
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-[#B5C8DD] sm:text-base sm:leading-7">
            Modern enterprises often struggle with fragmented systems and manual processes. Zylo resolves these challenges by converting technical bottlenecks into high-performing digital assets, enabling AI-ready growth.
          </p>
        </header>

        <div ref={scene} className="rs-scene mt-8 grid min-w-0 items-center gap-8 md:grid-cols-2 md:gap-6 lg:mt-10 lg:gap-12">
          <div className="min-w-0">
            <div className="rs-orbit relative mx-auto aspect-square w-full max-w-[28rem]" data-rs-nav role="group" aria-label="Choose a data challenge on the circle">
              <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                {NODES.map((node, i) => <line key={i} className="rs-ray" x1="200" y1="200" x2={node.x * 4} y2={node.y * 4} stroke="#00AEEF" strokeWidth="1" style={{ opacity: i === 0 ? 0.6 : 0.08 }} />)}
                <circle cx="200" cy="200" r="168" stroke="white" strokeOpacity="0.1" />
                <circle className="rs-progress-circle" cx="200" cy="200" r="168" stroke="#00AEEF" strokeWidth="2" strokeLinecap="round" strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE * 0.8} transform="rotate(-90 200 200)" />
                <g className="rs-spin-reverse">
                  <circle cx="200" cy="200" r="140" stroke="#65D6FF" strokeOpacity="0.25" strokeDasharray="2 12" />
                </g>
                <g className="rs-spin-slow">
                  <circle cx="200" cy="200" r="187" stroke="white" strokeOpacity="0.12" strokeDasharray="44 98 3 42" />
                  <circle cx="200" cy="13" r="3.5" fill="#00AEEF" />
                  <circle cx="200" cy="387" r="2.5" fill="#8BE3FF" />
                </g>
              </svg>
              <span className="rs-pulse pointer-events-none absolute inset-[17%] rounded-full border border-[#00AEEF]/40 opacity-0" aria-hidden="true" />
              <div className="absolute inset-[20%] overflow-hidden rounded-full border border-white/15 bg-[#0D2947] shadow-[0_0_65px_rgba(0,174,239,0.16)]">
                <div className="rs-core-motion absolute -inset-[3%]">
                  {HURDLES.map((hurdle, i) => (
                    <div key={hurdle.title} className="rs-image-layer absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }} aria-hidden={i !== activeIndex}>
                      <Image src={hurdle.image} alt={hurdle.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 768px) 240px, 65vw" className="object-cover object-center" />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031323]/80 via-transparent to-transparent" />
                <span className="absolute bottom-[12%] left-1/2 max-w-[85%] -translate-x-1/2 rounded-full border border-white/15 bg-[#071D35]/80 px-2.5 py-1.5 text-center text-[9px] font-semibold tracking-wide text-white backdrop-blur-md sm:px-3 sm:text-[11px]">
                  {selected.signal}
                </span>
              </div>

              {HURDLES.map((hurdle, i) => (
                <button
                  key={hurdle.title}
                  type="button"
                  data-rs-choice
                  aria-label={hurdle.title + ", challenge " + (i + 1) + " of 5"}
                  aria-controls={"rs-panel-" + i}
                  aria-pressed={activeIndex === i}
                  onClick={() => select(i)}
                  onKeyDown={(event) => onChoiceKeyDown(event, i)}
                  title={hurdle.title}
                  className={["absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-sm font-semibold transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55CCF7] motion-reduce:transition-none sm:size-12", activeIndex === i ? "border-[#56D4FF] bg-white text-[#0E2A4D] shadow-[0_0_24px_rgba(0,174,239,0.4)]" : "border-white/20 bg-[#103454] text-white/75 hover:border-[#55CCF7] hover:text-white"].join(" ")}
                  style={{ left: NODES[i].x + "%", top: NODES[i].y + "%" }}
                >
                  {"0" + (i + 1)}
                </button>
              ))}
            </div>

            <div className="mx-auto mt-1 flex max-w-[26rem] items-center justify-between gap-3 px-2">
              <button type="button" onClick={() => select(active.current - 1)} aria-label="Previous challenge" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#00AEEF] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55CCF7] motion-reduce:transition-none"><Arrow back /></button>
              <p className="text-center text-[11px] font-medium tracking-wide text-[#B5C8DD]">{"0" + (activeIndex + 1)} <span className="mx-1 text-white/25">/</span> 05 <span className="ml-2 hidden sm:inline">Explore the circle</span></p>
              <button type="button" onClick={() => select(active.current + 1)} aria-label="Next challenge" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#00AEEF] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55CCF7] motion-reduce:transition-none"><Arrow /></button>
            </div>
          </div>

          <div className="min-w-0 rounded-[1.75rem] border border-white/10 bg-[#102E4C]/70 p-5 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:p-6 lg:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A5BED6]">
                <span className="size-1.5 rounded-full bg-[#00AEEF]" />
                A clearer path forward
              </span>
              <span className="text-xs font-medium tabular-nums text-[#64D5FF]">{"0" + (activeIndex + 1) + " / 05"}</span>
            </div>
            <div className="rs-panels grid" aria-live={manualMode ? "polite" : "off"} aria-atomic="true">
              {HURDLES.map((hurdle, i) => (
                <article
                  key={hurdle.title}
                  id={"rs-panel-" + i}
                  className="rs-copy-panel col-start-1 row-start-1 min-w-0 [overflow-wrap:anywhere]"
                  aria-hidden={i !== activeIndex}
                  inert={i !== activeIndex}
                  style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                >
                  <p className="text-xs font-semibold text-[#68D5FF]">The challenge</p>
                  <h3 className="mt-2.5 font-[family-name:var(--rs-display)] text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{hurdle.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#C0D0E0] lg:text-base lg:leading-7">{hurdle.text}</p>
                  <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-sm font-medium text-[#8AE1FF]">
                    <svg className="mt-0.5 size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8" /></svg>
                    <span>{hurdle.solution}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button type="button" onClick={openSolution} aria-haspopup="dialog" aria-controls="rs-solution-popup" className="inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0E2A4D] transition-colors hover:bg-[#CDEFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55CCF7] motion-reduce:transition-none">
                <span className="min-w-0 break-words">Explore the solution</span><Arrow className="size-4 shrink-0" />
              </button>
              <button type="button" onClick={toggleFollow} aria-pressed={!manualMode} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-xs font-medium text-[#AEC6DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55CCF7] motion-reduce:hidden">
                <span className={["size-1.5 rounded-full", manualMode ? "bg-white/30" : "bg-[#00AEEF]"].join(" ")} aria-hidden="true" />
                Follow scroll
              </button>
            </div>
          </div>
        </div>

        <nav className="rs-topic-nav mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5" data-rs-nav aria-label="Data challenges">
          {HURDLES.map((hurdle, i) => (
            <button
              key={hurdle.title}
              type="button"
              data-rs-choice
              aria-pressed={activeIndex === i}
              aria-controls={"rs-panel-" + i}
              onClick={() => select(i)}
              onKeyDown={(event) => onChoiceKeyDown(event, i)}
              className={["rs-topic-button flex min-h-12 min-w-0 items-center gap-3 rounded-xl border px-3 py-3 text-left text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55CCF7] motion-reduce:transition-none sm:text-sm", activeIndex === i ? "border-[#00AEEF]/60 bg-[#00AEEF]/10 text-white" : "border-white/10 bg-white/[0.025] text-[#A9C0D5] hover:border-white/30 hover:text-white"].join(" ")}
            >
              <span className="shrink-0 text-[10px] tabular-nums text-[#64D5FF]">{"0" + (i + 1)}</span>
              <span className="min-w-0 break-words">{hurdle.short}</span>
            </button>
          ))}
        </nav>
      </div>

      <dialog
        ref={dialog}
        id="rs-solution-popup"
        aria-labelledby="rs-popup-heading"
        aria-describedby="rs-popup-description"
        onCancel={(event) => { event.preventDefault(); setPopupOpen(false); }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const buttons = event.currentTarget.querySelectorAll("button:not([disabled])");
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setPopupOpen(false);
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100vw-2rem))] max-w-none overflow-y-auto rounded-3xl border border-[#17508F]/15 bg-white p-0 text-[#0E2A4D] shadow-2xl backdrop:bg-[#020B16]/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative h-36 overflow-hidden bg-[#081D35] sm:h-44">
          <Image src={selected.image} alt="" fill sizes="(min-width: 640px) 512px, 100vw" className="object-cover object-center opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081D35]/70 to-transparent" />
          <span className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-[#081D35]/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">{selected.signal}</span>
          <button type="button" onClick={() => setPopupOpen(false)} aria-label="Close solution details" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-white text-[#0E2A4D] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEEF]">
            <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
          </button>
        </div>
        <div className="p-5 sm:p-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17508F]">How we resolve it</p>
          <h3 id="rs-popup-heading" className="mt-2 font-[family-name:var(--rs-display)] text-2xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{selected.solution}</h3>
          <p id="rs-popup-description" className="mt-3 text-sm leading-6 text-[#52677D]">A practical approach to {selected.short.toLowerCase()}.</p>
          <ol className="mt-5 grid gap-4">
            {selected.steps.map((step, i) => (
              <li key={step} className="flex min-w-0 items-start gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E5F6FD] text-xs font-semibold text-[#17508F]">{i + 1}</span>
                <span className="min-w-0 pt-0.5 text-sm leading-6 [overflow-wrap:anywhere]">{step}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setPopupOpen(false)} className="mt-6 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[#17508F]/20 px-4 py-2 text-sm font-semibold text-[#17508F] transition-colors hover:bg-[#EDF7FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:transition-none"><Arrow back className="size-4 shrink-0" /><span className="min-w-0 break-words">Back to explorer</span></button>
        </div>
      </dialog>
    </section>
  );
}
