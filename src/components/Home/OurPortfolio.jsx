"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--op-display" });
const body = Inter({ subsets: ["latin"], variable: "--op-body" });
const PROJECT_DURATION = 6500;

/* Projects and the matching illustration themes. */
const PROJECTS = [
  { title: "Microsoft Cloud", subtitle: "Cloud Migration Project" },
  { title: "Data Analytics", subtitle: "Digital Transformation" },
  { title: "Odoo ERP", subtitle: "ERP Implementation" },
];

const THEMES = [
  { bg: "#0B2748", fg: "#EAF3FC", accent: "#00AEEF" },
  { bg: "#00AEEF", fg: "#0B2748", accent: "#FFFFFF" },
  { bg: "#17508F", fg: "#FFFFFF", accent: "#8FE0FF" },
];
const themeVars = (t) => ({ "--op-bg": t.bg, "--op-fg": t.fg, "--op-accent": t.accent });

const FG = { stroke: "var(--op-fg)" };
const ACC = { fill: "var(--op-accent)" };

/* ------------------------------------------------------------------ */
/* Three living illustrations                                           */
/* ------------------------------------------------------------------ */
function CloudArt() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" style={FG}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="50" y={110 + i * 58} width="110" height="44" rx="8" />
            <path d={`M66 ${132 + i * 58} H108`} />
            <circle className="led" cx="140" cy={132 + i * 58} r="4.5" style={{ ...ACC, stroke: "none" }} />
          </g>
        ))}
        <path d="M172 190 C260 110 330 110 398 180" strokeDasharray="4 9" opacity="0.45" />
        <path
          className="cloud"
          d="M400 235 C365 235 360 190 395 185 C393 145 450 125 478 160 C500 135 555 150 548 190 C585 190 585 235 548 235 Z"
          style={{ ...FG, fill: "var(--op-accent)", fillOpacity: 0.28 }}
        />
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} className="pk" opacity="0">
          <rect x="-7" y="-7" width="14" height="14" rx="3" style={ACC} />
        </g>
      ))}
    </svg>
  );
}

function AnalyticsArt() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <path d="M40 332 H570" strokeWidth="3" strokeLinecap="round" style={FG} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} className="bar" x={64 + i * 55} y="100" width="36" height="232" rx="6" style={{ fill: "var(--op-accent)" }} opacity="0.9" />
      ))}
      <path
        className="trend"
        d="M60 290 L150 235 L230 255 L320 170 L410 190 L500 112 L560 86"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={FG}
      />
      <circle className="tip" cx="560" cy="86" r="11" style={{ fill: "var(--op-fg)" }} />
      {[
        [90, 56, 9],
        [310, 44, 12],
        [520, 62, 8],
      ].map(([x, y, r]) => (
        <circle key={x} className="bob" cx={x} cy={y} r={r} style={{ fill: "var(--op-fg)" }} opacity="0.55" />
      ))}
    </svg>
  );
}

const MODS = Array.from({ length: 6 }, (_, k) => ({ x: 100 + (k % 3) * 160, y: 110 + Math.floor(k / 3) * 120 }));
function ErpArt() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <path
        className="flow"
        d="M210 150 H260 M370 150 H420 M210 270 H260 M370 270 H420 M155 190 V230 M315 190 V230 M475 190 V230"
        fill="none"
        strokeWidth="3"
        strokeDasharray="5 8"
        strokeLinecap="round"
        style={FG}
        opacity="0.55"
      />
      {MODS.map((m, k) => (
        <g key={k} className="mod" data-cx={m.x + 55} data-cy={m.y + 40}>
          <rect x={m.x} y={m.y} width="110" height="80" rx="16" strokeWidth="2.5" style={{ ...FG, fill: "var(--op-fg)", fillOpacity: 0.1 }} />
          <path d={`M${m.x + 22} ${m.y + 30} H${m.x + 74} M${m.x + 22} ${m.y + 50} H${m.x + 52}`} strokeWidth="3" strokeLinecap="round" style={FG} />
        </g>
      ))}
      <rect className="sel" x="92" y="102" width="126" height="96" rx="20" fill="none" strokeWidth="5" style={{ stroke: "var(--op-accent)" }} />
    </svg>
  );
}
const ARTS = [CloudArt, AnalyticsArt, ErpArt];


function createAmbient(scene, index) {
  const loop = gsap.timeline({ paused: true });
  if (index === 0) {
    scene.querySelectorAll(".led").forEach((led, i) => {
      loop.to(led, { opacity: 0.2, duration: 0.6 + i * 0.15, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
    });
    scene.querySelectorAll(".pk").forEach((packet, i) => {
      const y = 132 + (i % 4) * 58;
      const travel = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: i * 0.35 })
        .set(packet, { x: 168, y, opacity: 0 })
        .to(packet, { opacity: 1, duration: 0.15 })
        .to(packet, { x: 410, y: 188, duration: 1.6, ease: "power1.inOut" }, 0)
        .to(packet, { opacity: 0, duration: 0.2 }, 1.4);
      loop.add(travel, 0);
    });
    loop.to(scene.querySelector(".cloud"), { scale: 1.06, svgOrigin: "475 185", duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
  } else if (index === 1) {
    scene.querySelectorAll(".bar").forEach((bar, i) => {
      gsap.set(bar, { transformOrigin: "50% 100%" });
      loop.fromTo(bar, { scaleY: 0.25 + (i % 3) * 0.12 }, { scaleY: 0.55 + (i % 4) * 0.14, duration: 1.2 + i * 0.08, repeat: -1, yoyo: true, ease: "sine.inOut" }, i * 0.08);
    });
    const line = scene.querySelector(".trend");
    const length = line.getTotalLength();
    const draw = gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
      .fromTo(line, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
      .to(line, { opacity: 0, duration: 0.4 }, "+=0.8");
    loop.add(draw, 0);
    loop.to(scene.querySelector(".tip"), { scale: 1.3, svgOrigin: "560 86", opacity: 0.5, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
    loop.to(scene.querySelectorAll(".bob"), { y: 14, duration: 1.5, stagger: 0.2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
  } else {
    loop.to(scene.querySelector(".flow"), { strokeDashoffset: -52, duration: 2, repeat: -1, ease: "none" }, 0);
    const selector = scene.querySelector(".sel");
    const modules = [...scene.querySelectorAll(".mod")];
    const cycle = gsap.timeline({ repeat: -1 });
    [0, 1, 2, 5, 4, 3].forEach(i => {
      cycle.to(selector, { attr: { x: MODS[i].x - 8, y: MODS[i].y - 8 }, duration: 0.5, ease: "power2.inOut" })
        .to(modules[i], { scale: 1.1, svgOrigin: `${MODS[i].x + 55} ${MODS[i].y + 40}`, duration: 0.25, repeat: 1, yoyo: true, ease: "sine.inOut" }, "<0.2")
        .to({}, { duration: 0.3 });
    });
    loop.add(cycle, 0);
  }
  return loop;
}

export default function OurPortfolio() {
  const root = useRef(null);
  const controller = useRef(null);
  const autoplay = useRef(null);
  const settings = useRef({ index: 0, paused: false });
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = root.current;
    const header = document.querySelector("body > header");
    const measure = () => section.style.setProperty("--op-header-height", `${header?.offsetHeight || 64}px`);
    measure();
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    return () => { observer.disconnect(); section.style.removeProperty("--op-header-height"); };
  }, []);

  useEffect(() => {
    const section = root.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scenes = [...section.querySelectorAll("[data-op-scene]")];
      const loops = scenes.map((scene, index) => createAmbient(scene, index));
      let visible = false;
      const playback = { ...settings.current, sync: null };
      playback.sync = () => loops.forEach((loop, index) => {
        if (visible && !document.hidden && !playback.paused && index === playback.index) loop.play();
        else loop.pause();
      });
      controller.current = playback;
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback.sync(); });
      observer.observe(section);
      document.addEventListener("visibilitychange", playback.sync);
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", playback.sync);
        controller.current = null;
      };
    }, root);
    return () => media.revert();
  }, []);

  useEffect(() => {
    settings.current = { index: activeIndex, paused };
    if (controller.current) {
      controller.current.index = activeIndex;
      controller.current.paused = paused;
      controller.current.sync();
    }
    autoplay.current?.();
  }, [activeIndex, paused]);

  useEffect(() => {
    const section = root.current;
    const progress = section.querySelector("[data-op-auto-progress]");
    const animation = progress.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: PROJECT_DURATION, easing: "linear", fill: "forwards" },
    );
    animation.pause();
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !settings.current.paused) animation.play();
      else animation.pause();
    };
    animation.onfinish = () => setActiveIndex(index => (index + 1) % PROJECTS.length);
    autoplay.current = sync;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    return () => {
      animation.onfinish = null;
      animation.cancel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      autoplay.current = null;
    };
  }, [activeIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scene = root.current.querySelectorAll("[data-op-scene]")[activeIndex];
    const context = gsap.context(() => {
      gsap.fromTo(scene.querySelector("[data-op-content]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.fromTo(scene.querySelector(".op-art"), { scale: 0.94, y: 16 }, { scale: 1, y: 0, duration: 0.75, ease: "power3.out", clearProps: "transform" });
    }, scene);
    return () => context.revert();
  }, [activeIndex]);

  return (
    <section ref={root} id="our-portfolio" tabIndex={0} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} aria-labelledby="op-heading" aria-describedby="op-autoplay-hint" aria-roledescription="carousel" style={themeVars(THEMES[activeIndex])} className={`${display.variable} ${body.variable} relative flex h-[calc(100svh-var(--op-header-height,4rem))] min-h-60 flex-col overflow-hidden bg-[var(--op-bg)] font-[family-name:var(--op-body)] text-[var(--op-fg)] transition-colors duration-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current motion-reduce:transition-none`}>
      <div className="container mx-auto flex min-h-0 flex-1 flex-col px-4 py-3 sm:px-6 sm:py-5 lg:px-8 lg:py-7 [@media(max-height:500px)]:py-2">
        <header className="relative z-20 flex shrink-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-2 hidden text-[9px] font-semibold tracking-[0.18em] opacity-60 sm:block [@media(max-height:500px)]:hidden">SELECTED WORK / REAL POSSIBILITIES</p>
            <h2 id="op-heading" className="font-[family-name:var(--op-display)] text-[clamp(1.5rem,4.7vw,4.5rem)] leading-none font-semibold tracking-[-0.05em]">Our Portfolio</h2>
            <p className="mt-2 max-w-[40ch] text-[11px] leading-5 opacity-70 sm:text-sm [@media(max-height:500px)]:hidden">Explore our projects and client transformations.</p>
          </div>
        </header>

        <div aria-live="off" className="relative min-h-0 flex-1">
          {PROJECTS.map((project, index) => {
            const Art = ARTS[index];
            const selected = activeIndex === index;
            return <article key={project.title} data-op-scene aria-hidden={!selected} inert={!selected} aria-labelledby={`op-title-${index}`} style={themeVars(THEMES[index])} className={`absolute inset-0 grid min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_auto] gap-2 py-2 transition-[opacity,translate,visibility] duration-500 motion-reduce:transition-none min-[480px]:grid-cols-[0.85fr_1.15fr] min-[480px]:grid-rows-1 min-[480px]:items-center min-[480px]:gap-4 sm:gap-6 lg:gap-10 ${selected ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-4 opacity-0"}`}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex items-center overflow-hidden"><span className="whitespace-nowrap font-[family-name:var(--op-display)] text-[clamp(7rem,20vw,28rem)] leading-none font-semibold tracking-[-0.055em] opacity-[0.12] [color:transparent] [-webkit-text-stroke:1px_var(--op-fg)]">{project.title}</span></div>
              <div className="op-art min-h-0 self-stretch min-[480px]:order-2"><Art /></div>
              <div data-op-content className="relative min-w-0 pb-1 min-[480px]:order-1 min-[480px]:pb-0">
                <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] opacity-70 sm:text-xs"><span aria-hidden="true" className="h-px w-5 bg-current" />{project.title}</p>
                <h3 id={`op-title-${index}`} className="max-w-[18ch] font-[family-name:var(--op-display)] text-[clamp(1.625rem,4.5vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.045em]">{project.subtitle}</h3>
                <p className="mt-3 hidden text-[11px] leading-6 opacity-65 lg:block [@media(max-height:600px)]:hidden">Connected thinking. Practical transformation.</p>
              </div>
            </article>;
          })}
        </div>

        <footer className="relative z-20 mt-2 flex min-h-10 shrink-0 items-center justify-between gap-4 border-t border-current/15 pt-2 sm:mt-3 sm:pt-3">
          <div aria-hidden="true" className="flex min-w-0 items-center gap-3"><div className="h-0.5 w-24 overflow-hidden rounded-full bg-current/15 sm:w-40"><div data-op-auto-progress className="h-full origin-left bg-current/60 [transform:scaleX(0)] motion-reduce:invisible" /></div><span className="text-[9px] tracking-[0.08em] opacity-60">AUTOMATIC SHOWCASE</span></div>
          <span aria-hidden="true" className="shrink-0 font-mono text-[10px] opacity-70">0{activeIndex + 1} / 03</span>
        </footer>
        <p id="op-autoplay-hint" className="sr-only">Projects change automatically. Focus this showcase to pause; move focus away to resume.</p>
      </div>
    </section>
  );
}
