"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import gsap from "gsap";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--bf-display" });
const body = Inter({ subsets: ["latin"], variable: "--bf-body" });

function Arrow({ className = "" }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IntegrationArt() {
  const id = useId();
  const modules = [
    { label: "Finance", x: 42, y: 62, icon: "M9 17V9m6 8V5m6 12V12", path: "M174 96C232 96 216 166 268 180" },
    { label: "Sales", x: 426, y: 62, icon: "m7 16 5-5 4 3 6-8m-6 0h6v6", path: "M426 96C368 96 384 166 332 180" },
    { label: "Operations", x: 26, y: 278, icon: "M7 8h16M7 14h16M7 20h16M11 5v6m8 0v6m-8 0v6", path: "M172 307C224 307 222 246 268 228" },
    { label: "Manufacturing", x: 410, y: 278, icon: "M7 22V11l6 4V9l6 4V5h4v17H7Zm5-4h1m4 0h1", path: "M410 307C366 307 378 246 332 228" },
  ];

  return (
    <svg className="block h-auto w-full overflow-visible" viewBox="0 0 600 390" role="img" aria-label="Finance, sales, operations and manufacturing flowing into one connected Odoo ERP platform">
      <defs>
        <linearGradient id={`${id}-core`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#53d6ff" /><stop offset="1" stopColor="#0085c8" /></linearGradient>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d2effb" /><stop offset="1" stopColor="#f5fcff" /></linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="#7fdcff" stopOpacity="0.5" /><stop offset="1" stopColor="#bcecff" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-shadow`} x="-50%" y="-60%" width="200%" height="240%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#1674a0" floodOpacity="0.13" /></filter>
      </defs>
      <ellipse cx="300" cy="215" rx="200" ry="160" fill={`url(#${id}-halo)`} />
      <g data-bf-orbit>
        <ellipse cx="300" cy="200" rx="176" ry="132" stroke="#b9e2f3" strokeDasharray="3 9" fill="none" />
        <circle cx="124" cy="200" r="4" fill="#59b7d9" /><circle cx="476" cy="200" r="4" fill="#59b7d9" />
      </g>
      {modules.map((module) => (
        <g key={module.label}>
          <path d={module.path} fill="none" stroke="#b0d9eb" strokeWidth="1.5" />
          <path data-bf-flow d={module.path} fill="none" stroke="#009ee0" strokeWidth="2.5" strokeDasharray="5 18" strokeLinecap="round" />
        </g>
      ))}
      <g data-bf-core>
        <ellipse cx="300" cy="274" rx="79" ry="17" fill="#6bbddc" opacity="0.13" />
        <path d="m207 217 93-52 93 52v25l-93 53-93-53Z" fill="#c0e5f5" />
        <path d="m207 217 93-52 93 52-93 53Z" fill={`url(#${id}-base)`} stroke="#a9d7ec" />
        <path d="M300 270v25m-93-78 93 53 93-53" stroke="#9dcee4" fill="none" />
        <g filter={`url(#${id}-shadow)`}>
          <path d="m222 169 78-44 78 44v31l-78 45-78-45Z" fill="#007cba" />
          <path d="m222 169 78-44 78 44-78 45Z" fill={`url(#${id}-core)`} stroke="#80dfff" />
          <path d="M300 214v31" stroke="#0069a3" />
          <path d="m274 167 26-15 26 15-26 15Zm0 9 26 15 26-15m-52 10 26 15 26-15" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {modules.map((module) => (
        <g key={module.label} data-bf-node>
          <rect x={module.x} y={module.y} width={module.label === "Manufacturing" ? 164 : 148} height="62" rx="17" fill="white" stroke="#d0e9f4" filter={`url(#${id}-shadow)`} />
          <rect x={module.x + 10} y={module.y + 11} width="38" height="40" rx="11" fill="#edf8fe" />
          <path d={module.icon} transform={`translate(${module.x + 14} ${module.y + 16})`} stroke="#078dc2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x={module.x + 58} y={module.y + 36} fill="#244e65" fontSize="12" fontWeight="600">{module.label}</text>
          <circle cx={module.x + (module.label === "Manufacturing" ? 151 : 135)} cy={module.y + 14} r="3" fill="#38bca3" />
        </g>
      ))}
      <g>
        <rect x="244" y="320" width="112" height="34" rx="17" fill="white" stroke="#cae6f3" />
        <circle cx="263" cy="337" r="3" fill="#008dcc" />
        <text x="307" y="341" textAnchor="middle" fill="#276079" fontSize="12" fontWeight="600">Odoo ERP</text>
      </g>
    </svg>
  );
}

function PredictionArt() {
  const id = useId();
  return (
    <svg className="block h-auto w-full overflow-visible" viewBox="0 0 300 180" role="img" aria-label="Pulse AI turns historical data into an upward forecast">
      <defs>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#38caff" stopOpacity="0.3" /><stop offset="1" stopColor="#38caff" stopOpacity="0" /></linearGradient>
        <linearGradient id={`${id}-line`}><stop stopColor="#008dcc" /><stop offset="1" stopColor="#8ceeff" /></linearGradient>
      </defs>
      {[40, 80, 120, 160].map(y => <line key={y} x1="12" x2="288" y1={y} y2={y} stroke="#8acbe0" strokeOpacity="0.12" />)}
      {[60, 120, 180, 240].map(x => <line key={x} x1={x} x2={x} y1="16" y2="160" stroke="#8acbe0" strokeOpacity="0.07" />)}
      <path d="M14 145C42 145 51 124 76 130S111 96 140 102 175 71 199 76 236 34 285 23V160H14Z" fill={`url(#${id}-area)`} />
      <path data-bf-chart d="M14 145C42 145 51 124 76 130S111 96 140 102 175 71 199 76 236 34 285 23" fill="none" stroke={`url(#${id}-line)`} strokeWidth="3" strokeLinecap="round" />
      <line x1="199" x2="199" y1="20" y2="160" stroke="#5bc9ed" strokeOpacity="0.3" strokeDasharray="3 5" />
      <circle data-bf-signal cx="285" cy="23" r="12" fill="#61d7ff" opacity="0.18" />
      <circle cx="285" cy="23" r="4" fill="#a6efff" />
      <g data-bf-forecast>
        <rect x="177" y="98" width="108" height="30" rx="9" fill="#163f59" stroke="#35758e" />
        <path d="m189 114 4-4 3 2 5-5" stroke="#76e4ff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <text x="209" y="117" fontSize="10" fill="#cdf5ff" fontWeight="500">Pulse forecast</text>
      </g>
    </svg>
  );
}

function ScalingArt() {
  const id = useId();
  return (
    <svg className="block h-auto w-full overflow-visible" viewBox="0 0 300 180" role="img" aria-label="Three secure data layers growing into a resilient, governed platform">
      <defs>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8f9ff" /><stop offset="1" stopColor="#a5daee" /></linearGradient>
        <linearGradient id={`${id}-face`}><stop stopColor="#66b8d9" /><stop offset="1" stopColor="#c3e7f5" /></linearGradient>
        <filter id={`${id}-shadow`} x="-50%" y="-100%" width="200%" height="300%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#3582a2" floodOpacity="0.15" /></filter>
      </defs>
      <ellipse cx="150" cy="158" rx="89" ry="14" fill="#dbeaf0" />
      {[0, 1, 2].map((layer) => (
        <g key={layer} data-bf-layer filter={`url(#${id}-shadow)`}>
          <g transform={`translate(0 ${-layer * 35})`}>
            <path d="m62 107 88-42 88 42v16l-88 43-88-43Z" fill={`url(#${id}-face)`} />
            <path d="m62 107 88-42 88 42-88 43Z" fill={`url(#${id}-top)`} stroke="#f2fbff" strokeWidth="1.5" />
            <path d="M150 150v16m-69-43 38 18" stroke="#83bcd2" fill="none" />
            <path d="m125 100 25-12 25 12-25 12Z" fill={layer === 2 ? "#069bd2" : "#d0eaf5"} stroke={layer === 2 ? "#66cee9" : "#aed6e6"} />
            <path d="m125 108 25 12 25-12" fill="none" stroke={layer === 2 ? "#0793c6" : "#aed6e6"} />
            {[0, 1, 2].map(light => <circle key={light} data-bf-light cx={190 + light * 10} cy={135 - light * 5} r="2" fill="#00a8d8" />)}
          </g>
        </g>
      ))}
      <g data-bf-secure>
        <circle cx="244" cy="53" r="19" fill="white" stroke="#d7e9f0" />
        <path d="m244 43 8 3v6c0 5-8 10-8 10s-8-5-8-10v-6Zm-4 9 3 3 5-6" stroke="#038caa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

export default function BuildingFuture() {
  const root = useRef(null);
  const controllerRef = useRef(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      const cards = [...section.querySelectorAll("[data-bf-card]")];
      const loops = [];
      const entrances = [];
      let chartEntrance;
      const visibleCards = new Set();
      const revealNodes = [...section.querySelectorAll("[data-bf-reveal]")];

      revealNodes.forEach(node => {
        const animation = gsap.fromTo(node,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", paused: true, clearProps: "transform,opacity" });
        entrances.push(animation);
      });
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const index = revealNodes.indexOf(entry.target);
          entrances[index].play();
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -32px 0px", threshold: 0.08 });
      revealNodes.forEach(node => revealObserver.observe(node));

      cards.forEach((card, index) => {
        const loop = gsap.timeline({ paused: true });
        loops.push(loop);
        if (index === 0) {
          loop.to(card.querySelector("[data-bf-core]"), { y: -9, duration: 2.7, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
          card.querySelectorAll("[data-bf-node]").forEach((node, i) => {
            loop.to(node, { y: i % 2 ? 6 : -6, duration: 2 + i * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut" }, i * 0.2);
          });
          loop.to(card.querySelectorAll("[data-bf-flow]"), { strokeDashoffset: -92, duration: 3, ease: "none", repeat: -1 }, 0);
          loop.to(card.querySelector("[data-bf-orbit]"), { rotation: 360, svgOrigin: "300 200", duration: 65, repeat: -1, ease: "none" }, 0);
        } else if (index === 1) {
          const path = card.querySelector("[data-bf-chart]");
          const length = path.getTotalLength();
          // The line draws once as the card fades into view.
          const draw = gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0, duration: 1.7, ease: "power2.out", paused: true,
          });
          chartEntrance = draw;
          loop.to(card.querySelector("[data-bf-forecast]"), { y: -6, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
          loop.fromTo(card.querySelector("[data-bf-signal]"), { scale: 0.65, opacity: 0.5 }, {
            scale: 1.5, opacity: 0, transformOrigin: "50% 50%", duration: 2, repeat: -1, ease: "power2.out",
          }, 0);
        } else {
          card.querySelectorAll("[data-bf-layer]").forEach((layer, i) => {
            loop.to(layer, { y: -4 - i * 3, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" }, i * 0.22);
          });
          loop.to(card.querySelectorAll("[data-bf-light]"), { opacity: 0.2, duration: 0.8, stagger: 0.12, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
          loop.to(card.querySelector("[data-bf-secure]"), { y: -6, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
        }
      });

      function syncPlayback() {
        loops.forEach((loop, index) => {
          if (visibleCards.has(cards[index]) && !pausedRef.current && !document.hidden) loop.play();
          else loop.pause();
        });
      }
      const cardObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            visibleCards.add(entry.target);
            if (entry.target === cards[1]) chartEntrance?.play();
          } else visibleCards.delete(entry.target);
        });
        syncPlayback();
      }, { threshold: 0.05 });
      cards.forEach(card => cardObserver.observe(card));
      controllerRef.current = { syncPlayback };
      document.addEventListener("visibilitychange", syncPlayback);

      // Pointer lighting is decorative; touch layouts use the same complete cards.
      const removeListeners = [];
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        cards.forEach(card => {
          const glow = card.querySelector("[data-bf-hover-glow]");
          const xTo = gsap.quickTo(glow, "x", { duration: 0.5 });
          const yTo = gsap.quickTo(glow, "y", { duration: 0.5 });
          const move = event => {
            if (pausedRef.current) return;
            const rect = card.getBoundingClientRect();
            xTo(event.clientX - rect.left);
            yTo(event.clientY - rect.top);
          };
          card.addEventListener("pointermove", move);
          removeListeners.push(() => card.removeEventListener("pointermove", move));
        });
      }

      return () => {
        revealObserver.disconnect();
        cardObserver.disconnect();
        removeListeners.forEach(remove => remove());
        document.removeEventListener("visibilitychange", syncPlayback);
        controllerRef.current = null;
      };
    }, root);
    return () => media.revert();
  }, []);

  function togglePause() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    controllerRef.current?.syncPlayback();
  }

  return (
    <section ref={root} id="building-future" aria-labelledby="bf-heading" className={`relative isolate overflow-hidden bg-[#fbfdff] py-16 text-[#12334e] sm:py-20 lg:py-28 ${display.variable} ${body.variable} font-[family-name:var(--bf-body)]`}>
      <div aria-hidden="true" className="pointer-events-none absolute -top-72 right-0 -z-10 h-[48rem] w-[60rem] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,#d9f2ff_0%,transparent_65%)] opacity-70" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
          <p data-bf-reveal className="inline-flex items-center gap-2.5 rounded-full border border-[#dbeaf1] bg-white px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#3b7088] sm:text-[11px]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#00a3df] shadow-[0_0_0_4px_#e4f6fd]" />
            BUILT FOR WHAT&apos;S NEXT
          </p>
          <span data-bf-reveal className="hidden items-center gap-2 text-[11px] text-[#6e8797] sm:inline-flex"><span aria-hidden="true" className="h-px w-7 bg-[#b9d2de]" /> From complexity to possibility</span>
        </div>

        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end lg:gap-12">
          <h2 data-bf-reveal id="bf-heading" className="max-w-4xl font-[family-name:var(--bf-display)] text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.06] font-medium tracking-[-0.055em]">
            Building a scalable,<br className="hidden sm:block" /> <span className="bg-linear-to-r from-[#008bbf] via-[#05aadd] to-[#359cc2] bg-clip-text text-transparent">data-driven future.</span>
          </h2>
          <p data-bf-reveal className="max-w-[32ch] text-sm leading-7 text-[#617b8d] lg:pb-1">Turn disconnected systems into your next advantage. We connect your business, uncover what&apos;s next, and make room to grow.</p>
        </div>

        <div className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-12 xl:gap-6">
          <article data-bf-card data-bf-reveal aria-labelledby="bf-integrate" className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-[#d8eaf3] bg-linear-to-br from-[#eff9ff] via-[#f0f9fd] to-[#e4f2f9] p-6 transition-[box-shadow,border-color] duration-500 hover:border-[#aed9eb] hover:shadow-[0_24px_70px_-30px_#23799b40] motion-reduce:transition-none sm:rounded-[2rem] sm:p-8 md:col-span-2 xl:col-span-7 xl:row-span-2 xl:p-10">
            <div aria-hidden="true" data-bf-hover-glow className="pointer-events-none absolute top-0 left-0 -z-10 size-80 -translate-1/2 rounded-full bg-white/70 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#4a7b92]"><span className="grid size-7 place-items-center rounded-full border border-[#c3e0ed] font-mono text-[10px]">01</span> CONNECT YOUR ENTERPRISE</span>
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-[#c5dfeb] text-[#3b7b98] transition-[transform,background-color] duration-500 group-hover:rotate-45 group-hover:bg-white motion-reduce:transition-none"><Arrow /></span>
            </div>
            <div className="mt-7 sm:mt-9">
              <h3 id="bf-integrate" className="font-[family-name:var(--bf-display)] text-[clamp(2.5rem,4vw,3.75rem)] leading-none font-medium tracking-[-0.055em]">Integrate<span className="text-[#009dd7]">.</span></h3>
              <p className="mt-3 text-base tracking-[-0.02em] text-[#53798d] sm:text-lg">Your systems. One ecosystem.</p>
            </div>
            <div className="relative my-auto py-5 sm:px-2 sm:py-7 xl:py-9">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(#5cacc22b_1px,transparent_1px)] bg-size-[18px_18px] mask-[radial-gradient(ellipse_at_center,black,transparent_72%)]" />
              <div className="relative mx-auto w-full max-w-[35rem]"><IntegrationArt /></div>
            </div>
            <div className="relative border-t border-[#cce3ee] pt-5 sm:pt-6">
              <p className="mb-2 text-sm font-semibold tracking-[-0.01em] text-[#214c64]">Unified Enterprise Integration</p>
              <p className="max-w-[64ch] text-[13px] leading-[1.9] text-[#57778a]">Zylo removes legacy silos by deploying connected enterprise platforms designed for end-to-end visibility. Using Odoo ERP as a core foundation, we integrate finance, sales, operations, and manufacturing into a single enterprise data environment.</p>
              <div className="mt-5 flex flex-wrap gap-2 text-[10px] font-medium text-[#4d7a90]"><span className="rounded-full border border-[#cce3ed] bg-white/60 px-3 py-1.5">Odoo ERP</span><span className="rounded-full border border-[#cce3ed] bg-white/60 px-3 py-1.5">Connected operations</span><span className="rounded-full border border-[#cce3ed] bg-white/60 px-3 py-1.5">One source of truth</span></div>
            </div>
          </article>

          <article data-bf-card data-bf-reveal aria-labelledby="bf-predict" className="group relative isolate min-w-0 overflow-hidden rounded-[1.75rem] border border-[#204c65] bg-[#0d2e44] p-6 text-white transition-[box-shadow,border-color] duration-500 hover:border-[#3c819a] hover:shadow-[0_24px_70px_-30px_#0c4f7370] motion-reduce:transition-none sm:rounded-[2rem] sm:p-7 xl:col-span-5 xl:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 -z-10 size-80 rounded-full bg-[#159fc2]/15 blur-3xl" />
            <div aria-hidden="true" data-bf-hover-glow className="pointer-events-none absolute top-0 left-0 -z-10 size-64 -translate-1/2 rounded-full bg-[#35d8ff]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden" />
            <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#9bc5d6]"><span className="grid size-7 place-items-center rounded-full border border-[#3b6177] font-mono text-[10px]">02</span> INTELLIGENCE IN MOTION</span>
            <div className="mt-5 grid grid-cols-1 items-center gap-2 min-[400px]:grid-cols-[0.9fr_1.1fr] md:grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h3 id="bf-predict" className="font-[family-name:var(--bf-display)] text-[clamp(2.25rem,3vw,3rem)] leading-none font-medium tracking-[-0.05em]">Predict<span className="text-[#62d9f7]">.</span></h3>
                <p className="mt-3 text-sm leading-6 text-[#a6c6d5]">A clearer view<br className="hidden min-[400px]:block md:hidden lg:block" /> of what&apos;s next.</p>
              </div>
              <div className="mx-auto w-full max-w-[19rem] py-3 min-[400px]:py-0 md:py-3 lg:py-0"><PredictionArt /></div>
            </div>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="mb-2 text-sm font-semibold tracking-[-0.01em] text-[#e0f3fa]">Intelligent Predictive Insights</p>
              <p className="text-[12px] leading-[1.9] text-[#aac5d4]">We help organizations move beyond static reports toward forward-looking analysis. By applying AI-driven analytics and Zylo&apos;s proprietary product Pulse, our AI data solution transforms complex datasets into clear strategic signals.</p>
            </div>
          </article>

          <article data-bf-card data-bf-reveal aria-labelledby="bf-scale" className="group relative isolate min-w-0 overflow-hidden rounded-[1.75rem] border border-[#dce8ef] bg-[#f2f6fa] p-6 transition-[box-shadow,border-color] duration-500 hover:border-[#bdcfdf] hover:shadow-[0_24px_70px_-30px_#35577435] motion-reduce:transition-none sm:rounded-[2rem] sm:p-7 xl:col-span-5 xl:p-8">
            <div aria-hidden="true" data-bf-hover-glow className="pointer-events-none absolute top-0 left-0 -z-10 size-64 -translate-1/2 rounded-full bg-white opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden" />
            <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#6c8194]"><span className="grid size-7 place-items-center rounded-full border border-[#d1dfe9] font-mono text-[10px]">03</span> ENGINEERED FOR GROWTH</span>
            <div className="mt-5 grid grid-cols-1 items-center gap-2 min-[400px]:grid-cols-[0.9fr_1.1fr] md:grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h3 id="bf-scale" className="font-[family-name:var(--bf-display)] text-[clamp(2.25rem,3vw,3rem)] leading-none font-medium tracking-[-0.05em]">Scale<span className="text-[#009dd7]">.</span></h3>
                <p className="mt-3 text-sm leading-6 text-[#6c8394]">Built for today.<br className="hidden min-[400px]:block md:hidden lg:block" /> Ready for beyond.</p>
              </div>
              <div className="mx-auto w-full max-w-[19rem] py-3 min-[400px]:py-0 md:py-3 lg:py-0"><ScalingArt /></div>
            </div>
            <div className="mt-4 border-t border-[#d8e4ed] pt-4">
              <p className="mb-2 text-sm font-semibold tracking-[-0.01em] text-[#294e66]">Sustainable Data Scaling</p>
              <p className="text-[12px] leading-[1.9] text-[#627d90]">Our architectures are engineered for growth, accommodating massive volumes through robust engineering. We ensure your data platform remains resilient, supporting long-term expansion via advanced Big Data governance and secure ETL pipelines.</p>
            </div>
          </article>
        </div>

        <div data-bf-reveal className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:mt-8">
          <p className="flex items-center gap-2.5 text-[11px] leading-6 text-[#6b8596]"><span aria-hidden="true" className="size-1 rounded-full bg-[#20a2cc]" /> Three capabilities. Endless possibilities.</p>
          <button type="button" data-bf-pause onClick={togglePause} aria-pressed={paused} aria-label={paused ? "Resume ambient animations" : "Pause ambient animations"} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-[11px] text-[#607e91] transition-colors hover:bg-[#eaf4f9] hover:text-[#007fae] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008dc4] motion-reduce:hidden">
            <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">{paused ? <path d="m8 5 12 7-12 7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>
            {paused ? "Resume motion" : "Pause motion"}
          </button>
          <span className="hidden text-[11px] text-[#607e91] motion-reduce:inline">Motion off</span>
        </div>
      </div>
    </section>
  );
}
