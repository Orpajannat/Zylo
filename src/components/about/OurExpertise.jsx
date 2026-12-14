"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

const BAR_H = [34, 52, 44, 72, 64, 92];
const BAR_LINE = BAR_H.map((h, i) => `${i ? "L" : "M"}${33 + i * 28} ${112 - h}`).join(" ");

const AI_LAYERS = [
  [35, 75, 115].map((y) => ({ x: 30, y })),
  [25, 58, 92, 125].map((y) => ({ x: 100, y })),
  [50, 100].map((y) => ({ x: 170, y })),
];
const AI_LINES = AI_LAYERS.slice(0, -1).flatMap((layer, li) =>
  layer.flatMap((a) => AI_LAYERS[li + 1].map((b) => ({ a, b }))),
);

const LEFT = [24, 70, 116];
const RIGHT = [24, 70, 116];

/* ------------------------------ Artwork ------------------------------ */
const svgProps = {
  viewBox: "0 0 200 150",
  className: "h-full w-full overflow-visible",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const ErpArt = () => (
  <svg {...svgProps}>
    {[0, 1, 2, 3].map((i) => {
      const y = 112 - i * 26;
      const top = i === 3;
      return (
        <g key={i} className="erp-disc">
          <path d={`M44 ${y}v14a56 14 0 0 0 112 0v-14`} />
          <ellipse cx="100" cy={y} rx="56" ry="14" fill={top ? "#0ea5e9" : "none"} stroke={top ? "#0ea5e9" : "currentColor"} />
        </g>
      );
    })}
  </svg>
);

const BiArt = () => (
  <svg {...svgProps}>
    <path d="M14 128H186" opacity="0.5" />
    {BAR_H.map((h, i) => (
      <rect key={i} className="bi-bar" x={24 + i * 28} y={128 - h} width="18" height={h} rx="4" fill="currentColor" fillOpacity="0.18" />
    ))}
    <path className="bi-line" d={BAR_LINE} pathLength={1} strokeDasharray={1} stroke="#0ea5e9" strokeWidth="3" />
    <circle className="bi-dot" cx={33 + 5 * 28} cy={112 - 92} r="6" fill="#0ea5e9" stroke="none" />
  </svg>
);

const AiArt = () => (
  <svg {...svgProps} strokeWidth={1.5}>
    {AI_LINES.map(({ a, b }, i) => (
      <path key={i} className="ai-line" d={`M${a.x} ${a.y}L${b.x} ${b.y}`} pathLength={1} strokeDasharray={1} opacity="0.45" />
    ))}
    {AI_LAYERS.map((layer, li) =>
      layer.map((n, ni) => (
        <circle
          key={`${li}-${ni}`}
          className="ai-node"
          cx={n.x}
          cy={n.y}
          r={li === 2 ? 9 : 7}
          fill={li === 2 ? "#0ea5e9" : "currentColor"}
          stroke="none"
        />
      )),
    )}
  </svg>
);

const IntegrationArt = () => (
  <svg {...svgProps} strokeWidth={1.5}>
    {LEFT.map((y) => (
      <path key={`l${y}`} className="int-line" d={`M35 ${y}L100 70`} pathLength={1} strokeDasharray={1} opacity="0.45" />
    ))}
    {RIGHT.map((y) => (
      <path key={`r${y}`} className="int-line" d={`M100 70L165 ${y}`} pathLength={1} strokeDasharray={1} opacity="0.45" />
    ))}
    {LEFT.map((y) => (
      <rect key={`ln${y}`} className="int-node" x="13" y={y - 11} width="22" height="22" rx="6" fill="currentColor" fillOpacity="0.18" />
    ))}
    {RIGHT.map((y) => (
      <rect key={`rn${y}`} className="int-node" x="165" y={y - 11} width="22" height="22" rx="6" fill="currentColor" fillOpacity="0.18" />
    ))}
    <circle className="int-ring" cx="100" cy="70" r="16" stroke="#0ea5e9" />
    <circle className="int-hub" cx="100" cy="70" r="14" fill="#0ea5e9" stroke="none" />
    {LEFT.map((y) => (
      <circle key={`pl${y}`} className="int-pk" cx="24" cy={y} r="3.5" fill="#0ea5e9" stroke="none" data-dx={76} data-dy={70 - y} />
    ))}
    {RIGHT.map((y) => (
      <circle key={`pr${y}`} className="int-pk" cx="100" cy="70" r="3.5" fill="#0ea5e9" stroke="none" data-dx={76} data-dy={y - 70} />
    ))}
  </svg>
);



const ITEMS = [
  { key: "erp", label: "ERP", title: "ERP Implementation", tag: "A stronger operational foundation", text: "Full-scale ERP deployments with Odoo and other enterprise platforms, customized to your business processes.", Art: ErpArt },
  { key: "bi", label: "Analytics & BI", title: "Analytics & BI", tag: "Clarity from every data point", text: "Transform raw data into actionable insights with advanced analytics, reporting, and visualization solutions.", Art: BiArt },
  { key: "ai", label: "AI & Automation", title: "AI & Automation", tag: "Intelligence that moves work forward", text: "AI-powered automation that streamlines operations, reduces manual effort, and enhances decision-making.", Art: AiArt },
  { key: "int", label: "Integration", title: "System Integration", tag: "Bring the whole business together", text: "Connect disparate systems into a unified ecosystem for seamless data flow and operational efficiency.", Art: IntegrationArt },
];

const ANIMS = {
  erp: (tl, q, loops) => {
    tl.from(q(".erp-disc"), { y: -110, opacity: 0, stagger: 0.16, duration: 0.8, ease: "bounce.out" }, 0.4);
    loops.push(
      gsap.to(q(".erp-disc"), { y: -4, duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.15, paused: true }),
    );
  },
  bi: (tl, q, loops) => {
    tl.from(q(".bi-bar"), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.09, duration: 0.8, ease: "back.out(1.6)" }, 0.4);
    tl.from(q(".bi-line"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut" }, 0.9);
    tl.from(q(".bi-dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, 1.8);
    loops.push(
      gsap.to(q(".bi-dot"), { scale: 1.6, transformOrigin: "50% 50%", duration: 0.8, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true }),
    );
  },
  ai: (tl, q, loops) => {
    tl.from(q(".ai-node"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.05, duration: 0.5, ease: "back.out(3)" }, 0.4);
    tl.from(q(".ai-line"), { strokeDashoffset: 1, stagger: 0.03, duration: 0.7, ease: "power2.out" }, 0.7);
    loops.push(
      gsap.to(q(".ai-node"), { scale: 1.35, transformOrigin: "50% 50%", duration: 0.6, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.12, paused: true }),
    );
  },
  int: (tl, q, loops) => {
    tl.from(q(".int-node"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.5, ease: "back.out(3)" }, 0.4);
    tl.from(q(".int-line"), { strokeDashoffset: 1, stagger: 0.05, duration: 0.7, ease: "power2.out" }, 0.6);
    tl.from(q(".int-hub"), { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 1.0);
    loops.push(
      gsap.fromTo(q(".int-ring"), { scale: 1, opacity: 0.7, transformOrigin: "50% 50%" }, { scale: 2.4, opacity: 0, duration: 1.6, repeat: -1, ease: "power1.out", paused: true }),
    );
    q(".int-pk").forEach((p, i) => {
      const dx = Number(p.dataset.dx);
      const dy = Number(p.dataset.dy);
      loops.push(
        gsap.fromTo(
          p,
          { x: 0, y: 0, opacity: 0 },
          { x: dx, y: dy, opacity: 1, duration: 1.3, ease: "power1.inOut", repeat: -1, repeatDelay: 0.5, delay: (i % 3) * 0.35, paused: true,
            onRepeat: () => gsap.set(p, { opacity: 0 }) },
        ),
      );
    });
  },
};



function HeadingWords({ text }) {
  return text.split(" ").map((word, index) => <span key={`${word}-${index}`} className="mr-[.22em] inline-block overflow-hidden pb-[.12em] align-bottom last:mr-0"><span data-exp-word className="inline-block">{word}</span></span>);
}

export default function OurExpertise() {
  const root = useRef(null);
  const scrolling = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const section = root.current;
    const header = document.querySelector("body > header");
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    const updateHeader = () => section.style.setProperty("--expertise-header", `${Math.ceil(header?.getBoundingClientRect().height || 0)}px`);
    updateHeader();

    media.add({ all: "all", reduced: "(prefers-reduced-motion: reduce)", pointer: "(pointer: fine)" }, (context) => {
      const rows = [...section.querySelectorAll("[data-expertise-row]")];
      const links = [...section.querySelectorAll("[data-expertise-link]")];
      const active = (key) => links.forEach((link) => { const selected = link.dataset.key === key; link.dataset.active = String(selected); if (selected) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current"); });
      rows.forEach((row) => ScrollTrigger.create({ trigger: row, start: "top 58%", end: "bottom 58%", onEnter: () => active(row.dataset.key), onEnterBack: () => active(row.dataset.key) }));
      if (context.conditions.reduced) return;

      gsap.from("[data-expertise-heading] [data-exp-word]", { yPercent: 115, rotation: 3, stagger: .09, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" } });
      gsap.from("[data-expertise-intro]", { y: 25, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 82%", toggleActions: "play none none reverse" } });
      gsap.fromTo("[data-expertise-backdrop]", { yPercent: -12, rotation: -6 }, { yPercent: 12, rotation: 6, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.2 } });

      const motion = [];
      const listeners = [];
      rows.forEach((row) => {
        const q = gsap.utils.selector(row);
        const loops = [];
        const state = { ready: false, visible: false, loops };
        motion.push(state);
        const sync = () => loops.forEach((loop) => loop.paused(!state.ready || !state.visible || document.hidden));
        const timeline = gsap.timeline({ paused: true, onComplete: () => { state.ready = true; sync(); } });
        timeline.from(q("[data-exp-word]"), { yPercent: 115, rotationX: -35, stagger: .06, duration: .85, ease: "power3.out" }, 0);
        timeline.from(q("[data-expertise-copy]"), { opacity: 0, y: 25, duration: .7, ease: "power2.out" }, .25);
        timeline.from(q("[data-expertise-art]"), { scale: .75, rotationY: -25, opacity: 0, transformPerspective: 900, duration: 1, ease: "power3.out" }, .1);
        ANIMS[row.dataset.key](timeline, q, loops);
        ScrollTrigger.create({ trigger: row, start: "top 88%", once: true, onEnter: () => timeline.play() });
        gsap.fromTo(q("[data-expertise-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 88%", end: "top 30%", scrub: .8 } });
        gsap.fromTo(q("[data-expertise-parallax]"), { y: -16 }, { y: 16, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 1.1 } });
        if (context.conditions.pointer) {
          const tilt = row.querySelector("[data-expertise-tilt]");
          const rotateX = gsap.quickTo(tilt, "rotationX", { duration: .6, ease: "power3.out" });
          const rotateY = gsap.quickTo(tilt, "rotationY", { duration: .6, ease: "power3.out" });
          gsap.set(tilt, { transformPerspective: 900 });
          const move = (event) => { const box = tilt.getBoundingClientRect(); rotateX((.5 - (event.clientY - box.top) / box.height) * 12); rotateY(((event.clientX - box.left) / box.width - .5) * 15); };
          const leave = () => { rotateX(0); rotateY(0); };
          tilt.addEventListener("pointermove", move); tilt.addEventListener("pointerleave", leave);
          listeners.push(() => { tilt.removeEventListener("pointermove", move); tilt.removeEventListener("pointerleave", leave); });
        }
      });

      const sync = () => motion.forEach((state) => state.loops.forEach((loop) => loop.paused(!state.ready || !state.visible || document.hidden)));
      const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { const index = rows.indexOf(entry.target); if (index !== -1) motion[index].visible = entry.isIntersecting; }); sync(); });
      rows.forEach((row) => observer.observe(row));
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); listeners.forEach((remove) => remove()); };
    }, section);

    const refresh = () => { updateHeader(); cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); }); };
    const observer = new ResizeObserver(refresh);
    if (header) observer.observe(header);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    const scrollState = scrolling;
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); scrollState.current?.kill(); media.revert(); };
  }, []);

  function goToExpertise(event, key) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(`expertise-${key}`);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    scrolling.current?.kill();
    scrolling.current = gsap.to(window, { scrollTo: { y: target, offsetY: Math.ceil(document.querySelector("body > header")?.getBoundingClientRect().height || 0) + 24, autoKill: true }, duration: 1.1, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  }

  return (
    <section ref={root} id="our-expertise" aria-labelledby="expertise-heading" className={`${body.className} relative overflow-clip bg-white py-14 text-sky-950 sm:py-20 lg:py-24`}>
      <div className="pointer-events-none absolute top-0 right-0 h-[700px] w-[65%] overflow-hidden" aria-hidden="true"><div data-expertise-backdrop className="absolute -top-20 -right-36 size-[650px] rounded-full border border-sky-100 p-16"><div className="size-full rounded-full border border-sky-100 p-16"><div className="size-full rounded-full bg-sky-50/60" /></div></div></div>
      <div className="relative mx-auto w-[calc(100%_-_40px)] max-w-[1440px] sm:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]">
        <div className="grid items-end gap-6 border-b border-sky-100 pb-9 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pb-12">
          <div><p className="mb-5 flex items-center gap-3 text-[9px] font-semibold tracking-[.18em] text-sky-600 uppercase"><span className="h-px w-6 bg-sky-400" />From complexity to capability</p><h2 id="expertise-heading" data-expertise-heading aria-label="Our Expertise" className={`${display.className} text-[clamp(40px,6.8vw,100px)] leading-[.95] font-medium tracking-[-.06em]`}><HeadingWords text="Our Expertise" /></h2></div>
          <p data-expertise-intro className="max-w-[460px] text-sm leading-[1.9] text-[#52758b] sm:text-base lg:justify-self-end">Comprehensive solutions across the entire digital transformation spectrum</p>
        </div>

        <div className="grid items-start gap-8 pt-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:pt-14 xl:gap-28">
          <aside className="hidden lg:sticky lg:top-[calc(var(--expertise-header,80px)_+_28px)] lg:block">
            <p className="text-[11px] leading-6 text-[#7695a7]">A connected approach to your next chapter.</p>
            <p className={`${display.className} mt-5 max-w-[400px] text-[clamp(28px,3.1vw,47px)] leading-[1.12] font-medium tracking-[-.045em]`}>Your systems.<br />Your data.<br /><span className="text-sky-500">Your next move.</span></p>
            <nav aria-label="Expertise areas" className="mt-10 border-t border-sky-100">{ITEMS.map((item, index) => <a key={item.key} data-expertise-link data-key={item.key} data-active={index === 0 ? "true" : "false"} aria-current={index === 0 ? "true" : undefined} href={`#expertise-${item.key}`} onClick={(event) => goToExpertise(event, item.key)} className="group flex min-h-14 items-center justify-between gap-4 border-b border-sky-100 px-1 py-3 text-sm text-[#7190a4] transition-colors hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 data-[active=true]:text-sky-700 motion-reduce:transition-none"><span className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-sky-200 transition-colors group-data-[active=true]:bg-sky-500 motion-reduce:transition-none" />{item.label}</span><span className="text-sky-400" aria-hidden="true">↗</span></a>)}</nav>
          </aside>

          <div className="min-w-0">{ITEMS.map(({ key, title, text, tag, Art }) => (
            <article id={`expertise-${key}`} key={key} tabIndex={-1} data-expertise-row data-key={key} aria-labelledby={`expertise-title-${key}`} className="relative scroll-mt-[calc(var(--expertise-header,80px)_+_24px)] py-8 outline-none first:pt-0 sm:py-12 lg:py-14">
              <div className="absolute inset-x-0 bottom-0 h-px bg-sky-100" aria-hidden="true"><div data-expertise-line className="h-full origin-left bg-sky-400" /></div>
              <div className="grid min-w-0 items-center gap-6 sm:grid-cols-[1fr_180px] sm:gap-8 xl:grid-cols-[1fr_230px]">
                <div className="min-w-0"><p data-expertise-copy className="mb-4 text-[9px] font-semibold tracking-[.13em] text-sky-600 uppercase">{tag}</p><h3 id={`expertise-title-${key}`} aria-label={title} className={`${display.className} text-[clamp(28px,3vw,45px)] leading-[1.1] font-medium tracking-[-.04em]`}><HeadingWords text={title} /></h3><p data-expertise-copy className="mt-4 max-w-[440px] text-[13px] leading-[1.9] text-[#52758b] sm:text-sm">{text}</p></div>
                <div data-expertise-parallax className="mx-auto w-full max-w-[220px] sm:max-w-none"><div data-expertise-tilt><div data-expertise-art className="relative aspect-[4/3] text-sky-600"><div className="pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-sky-50 blur-xl" aria-hidden="true" /><Art /></div></div></div>
              </div>
            </article>
          ))}</div>
        </div>
      </div>
    </section>
  );
}
