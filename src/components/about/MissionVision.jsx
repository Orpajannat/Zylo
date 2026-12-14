"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

gsap.registerPlugin(ScrollTrigger);

/* ---------- Stage geometry (SVG viewBox is -300..300, origin at centre) ---------- */
const N = 24;
const rand = (s) => {
  const x = Math.sin(s * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const TAU = Math.PI * 2;

// 1. Raw data: scattered
const SCATTER = Array.from({ length: N }, (_, i) => ({
  x: (rand(i + 1) - 0.5) * 640,
  y: (rand(i + 50) - 0.5) * 640,
}));

// 2. Mission: data converges on a target
const RADII = [46, 88, 130];
const TARGET = Array.from({ length: N }, (_, i) => {
  const ring = Math.floor(i / 8);
  const a = ((i % 8) / 8) * TAU + ring * 0.45;
  return { x: Math.cos(a) * RADII[ring], y: Math.sin(a) * RADII[ring] };
});

// 3. Vision: a connected network that climbs left to right
const VISION = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  return {
    x: -270 + t * 540,
    y: 100 - t * 200 + Math.sin(i * 0.9) * 38 + (rand(i + 9) - 0.5) * 36,
  };
});
const WEB = VISION.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
const FLIGHT = "M-270 118 C-120 90, 20 10, 270 -120";

const MISSION_HEAD = ["Smarter", "decisions,", "efficient", "operations."];
const VISION_HEAD = ["A", "trusted", "partner", "for", "digital", "transformation."];
const MISSION_TAGS = ["Data", "Automation", "Connected enterprise systems"];
const VISION_TAGS = ["Emerging markets", "Global markets", "Sustainable scale"];

function Words({ words, cls }) {
  return (
    <>
      {words.map((w) => (
        <span key={w} className="mr-[0.24em] inline-block max-w-full overflow-hidden align-bottom pb-[0.08em]">
          <span className={`${cls} inline-block max-w-full wrap-break-word will-change-transform`}>{w}</span>
        </span>
      ))}
    </>
  );
}

function Tags({ tags, cls }) {
  return (
    <ul className="mt-6 flex min-w-0 flex-wrap gap-2 sm:mt-8 sm:gap-2.5 [@media(max-height:800px)]:mt-4 [@media(max-height:800px)]:gap-1.5">
      {tags.map((t) => (
        <li
          key={t}
          className={`${cls} max-w-full rounded-full border border-[#8dbbea]/30 bg-white/5 px-3 py-1.5 text-xs leading-5 wrap-break-word text-[#8dbbea] backdrop-blur sm:px-4 sm:text-sm [@media(max-height:800px)]:px-2.5 [@media(max-height:800px)]:py-1 [@media(max-height:800px)]:text-[11px] [@media(max-height:800px)]:leading-4`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const TargetIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </svg>
);
const RocketIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
    <path d="M14.5 3.5c3-.6 5.6-.3 6 .1.4.4.7 3 .1 6-.4 2-1.6 3.7-3.2 5.1l-.6 3.6-3.3 1.9-1-3.7-3.8-3.8-3.7-1 1.9-3.3 3.6-.6c1.4-1.6 3.1-2.8 5-3.3Zm2.3 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM4.6 16.6c1-.1 2 .3 2.7 1 .7.7 1.1 1.7 1 2.7-1.8.5-3.5.5-4.8.2-.3-1.3-.3-3 .1-3.9Z" />
  </svg>
);

export default function MissionVision() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const section = root.current;
    const header = document.querySelector("body > header");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ctx;
    let resizeTimer;
    let disposed = false;
    const headerHeight = () => Math.ceil(header?.getBoundingClientRect().height || 0);
    const rebuild = () => {
      if (disposed) return;
      ctx?.revert();
      section.style.setProperty("--mv-header", `${headerHeight()}px`);
      ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const dots = q(".dot");
      const rings = q(".ring");
      const mWords = q(".m-word");
      const vWords = q(".v-word");
      const mFade = q(".m-fade");
      const vFade = q(".v-fade");
      const flight = root.current.querySelector(".flight");
      const copy = section.querySelector("[data-mv-copy]");
      const panelGrid = section.querySelector("[data-mv-panels]");
      const copyStyle = getComputedStyle(copy);
      const copySpace = parseFloat(copyStyle.paddingTop) + parseFloat(copyStyle.paddingBottom);
      const panelHeight = Math.max(...q(".panel").map((panel) => panel.offsetHeight));
      const fits = panelHeight + copySpace <= window.innerHeight - headerHeight();

      /* Short viewports and reduced motion keep both panels fully readable. */
      if (reducedMotion.matches || !fits) {
        section.dataset.layout = "flow";
        gsap.set(section, { height: "auto", minHeight: 0 });
        gsap.set(copy, { height: "auto", paddingTop: 48, paddingBottom: 104 });
        gsap.set(panelGrid, { rowGap: "64px" });
        gsap.set(q(".panel"), { gridRowStart: "auto" });
        gsap.set(q(".rocket, .core-pulse"), { opacity: 0 });
        gsap.set(q(".stage-wrap"), { opacity: .2 });
        dots.forEach((d, i) => gsap.set(d, TARGET[i]));
        gsap.set(rings, { strokeDashoffset: 0 });
        return;
      }
      section.dataset.layout = "pinned";

      /* ---------- Full motion ---------- */
      {
        gsap.set(dots, { opacity: 0 });
        dots.forEach((d, i) => gsap.set(d, SCATTER[i]));
        gsap.set(rings, { x: 0, y: 0, scale: 1, svgOrigin: "0 0", smoothOrigin: false, strokeDashoffset: 1 });
        gsap.set(".web, .trail", { strokeDashoffset: 1 });
        gsap.set(".core", { x: 0, y: 0, scale: 1, attr: { r: 0 }, svgOrigin: "0 0", smoothOrigin: false });
        gsap.set(".rocket", { opacity: 0 });
        gsap.set(".core-pulse", { opacity: 0 });
        gsap.set([mWords, vWords], { yPercent: 115 });
        gsap.set([mFade, vFade], { autoAlpha: 0, y: 24 });
        gsap.set(".v-panel", { autoAlpha: 0 });
        gsap.set(".lab-v", { opacity: 0.35 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: {
            id: "mission-vision-scroll",
            trigger: section,
            start: () => `top top+=${headerHeight()}`,
            end: () => `+=${window.innerHeight * 4.5}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        /* Mission: scattered data gathers into a target */
        tl.to(mWords, { yPercent: 0, stagger: 0.09, duration: 0.7, ease: "power4.out" }, 0.05);
        tl.to(mFade, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.6, ease: "power2.out" }, 0.6);
        dots.forEach((d, i) => {
          tl.to(d, { opacity: 1, duration: 0.4 }, 0.05 + i * 0.01);
          tl.to(d, { ...TARGET[i], duration: 1.3 }, 0.3 + i * 0.025);
        });
        tl.to(rings, { strokeDashoffset: 0, stagger: 0.18, duration: 0.8, ease: "power2.out" }, 0.9);
        tl.to(".core", { attr: { r: 12 }, duration: 0.7, ease: "back.out(2.4)" }, 1.4);
        tl.fromTo(".core-pulse", { x: 0, y: 0, scale: 1, attr: { r: 12 }, opacity: 0.55, svgOrigin: "0 0", smoothOrigin: false }, { attr: { r: 31.2 }, opacity: 0, duration: 0.7, ease: "power1.out" }, 1.6);

        /* Hand-off */
        tl.to(".m-panel", { autoAlpha: 0, y: -70, duration: 0.5, ease: "power2.in" }, 2.2);
        tl.to(".lab-m", { opacity: 0.35, duration: 0.3 }, 2.2);

        /* Vision: target opens into a network that scales outward */
        dots.forEach((d, i) => {
          tl.to(d, { ...VISION[i], duration: 1.3 }, 2.35 + i * 0.025);
        });
        tl.to(rings, { scale: 2.2, opacity: 0.16, svgOrigin: "0 0", smoothOrigin: false, stagger: 0.08, duration: 1.3 }, 2.35);
        tl.to(".core", { attr: { r: 4.8 }, opacity: 0.6, duration: 0.8 }, 2.35);
        tl.to(".v-panel", { autoAlpha: 1, duration: 0.1 }, 2.6);
        tl.to(".lab-v", { opacity: 1, duration: 0.3 }, 2.6);
        tl.to(vWords, { yPercent: 0, stagger: 0.08, duration: 0.7, ease: "power4.out" }, 2.65);
        tl.to(vFade, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.6, ease: "power2.out" }, 3.1);
        tl.to(".web", { strokeDashoffset: 0, duration: 1.1, ease: "none" }, 3.3);

        /* Rocket follows the growth path */
        const len = flight.getTotalLength();
        const prog = { p: 0 };
        tl.set(".rocket", { opacity: 1 }, 3.9);
        tl.to(".trail", { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 3.9);
        tl.to(
          prog,
          {
            p: 1,
            duration: 1.1,
            ease: "power2.inOut",
            onUpdate: () => {
              const a = flight.getPointAtLength(prog.p * len);
              const b = flight.getPointAtLength(Math.min(len, prog.p * len + 2));
              const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
              gsap.set(q(".rocket"), { x: a.x, y: a.y, rotation: deg, svgOrigin: "0 0" });
            },
          },
          3.9,
        );

        tl.to({}, { duration: 0.5 }); // breathing room before unpin
        tl.fromTo(".bar", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: tl.duration() }, 0);

        /* Slow ambient motion + mouse parallax, kept subtle */
        gsap.to(".halo", { rotation: 360, svgOrigin: "0 0", duration: 80, repeat: -1, ease: "none" });
        const px = gsap.quickTo(".stage-wrap", "x", { duration: 0.8, ease: "power3.out" });
        const py = gsap.quickTo(".stage-wrap", "y", { duration: 0.8, ease: "power3.out" });
        const onMove = (e) => {
          px((e.clientX / window.innerWidth - 0.5) * -24);
          py((e.clientY / window.innerHeight - 0.5) * -24);
        };
        if (window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
          window.addEventListener("mousemove", onMove);
          return () => window.removeEventListener("mousemove", onMove);
        }
      }
      }, root);
      ScrollTrigger.refresh();
    };
    const queueRebuild = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(rebuild, 160); };
    rebuild();
    window.addEventListener("resize", queueRebuild);
    reducedMotion.addEventListener("change", queueRebuild);
    const observer = new ResizeObserver(queueRebuild);
    if (header) observer.observe(header);
    document.fonts.ready.then(() => { if (!disposed) queueRebuild(); });
    return () => {
      disposed = true;
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", queueRebuild);
      reducedMotion.removeEventListener("change", queueRebuild);
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} id="mission-vision" className={`${body.className} relative h-[calc(100svh_-_var(--mv-header,80px))] w-full overflow-hidden bg-[#07162b] text-white`}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(141,187,234,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(141,187,234,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 70% 50%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 50%, black 30%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[32rem] rounded-full bg-[#1a4f8b]/30 blur-[120px]" />

      {/* Stage */}
      <div className="stage-wrap pointer-events-none absolute inset-0 flex items-center justify-center px-4 opacity-40 lg:left-[42%] lg:px-5 lg:opacity-100">
        <svg
          viewBox="-300 -300 600 600"
          className="w-full max-w-[min(100vw,88svh)] overflow-visible lg:max-w-[min(54vw,82svh)]"
          role="img"
          aria-label="Scattered data points gather into a target, then open into a connected network"
        >
          <g className="halo" opacity="0.35">
            <circle r="285" fill="none" stroke="#8dbbea" strokeWidth="0.6" strokeDasharray="2 9" />
          </g>

          {RADII.map((r) => (
            <circle
              key={r}
              className="ring"
              r={r}
              pathLength={1}
              strokeDasharray={1}
              fill="none"
              stroke="#8dbbea"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          ))}

          <path className="web" d={WEB} pathLength={1} strokeDasharray={1} fill="none" stroke="#8dbbea" strokeOpacity="0.4" strokeWidth="1" />
          <path className="flight" d={FLIGHT} fill="none" stroke="none" />
          <path className="trail" d={FLIGHT} pathLength={1} strokeDasharray={1} fill="none" stroke="#f5a524" strokeWidth="2" strokeLinecap="round" />

          <circle className="core-pulse" r="12" fill="#f5a524" opacity="0.5" />
          <circle className="core" r="12" fill="#f5a524" />

          {Array.from({ length: N }, (_, i) => (
            <circle key={i} className="dot" r={i % 6 === 0 ? 5 : 3.5} fill={i % 6 === 0 ? "#f5a524" : "#8dbbea"} />
          ))}

          <g className="rocket">
            <path d="M0 -15 L8 9 L0 5 L-8 9 Z" fill="#fff" />
            <circle cy="-3" r="2.4" fill="#1a4f8b" />
          </g>
        </svg>
      </div>

      {/* Copy */}
      <div data-mv-copy className="relative z-10 mx-auto grid h-full max-w-7xl items-center px-5 pt-10 pb-24 sm:px-8 sm:pt-12 sm:pb-28 lg:grid-cols-[1fr_1fr] lg:px-12 [@media(max-height:800px)]:pt-5 [@media(max-height:800px)]:pb-20">
        <div data-mv-panels className="grid w-full min-w-0 max-w-xl lg:pr-5 [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:min-w-0">
          <article className="panel m-panel" aria-labelledby="mission-title">
            <div className="m-fade flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a4f8b] text-white shadow-[0_0_0_8px_rgb(26_79_139/0.25)] sm:size-12 [@media(max-height:800px)]:size-8 [@media(max-height:800px)]:[&_svg]:size-5">
                <TargetIcon />
              </span>
              <h2 id="mission-title" className={`${display.className} text-lg text-[#8dbbea] sm:text-xl`}>
                Our Mission
              </h2>
            </div>
            <p className={`mt-6 ${display.className} text-[clamp(2rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-tight sm:mt-8 [@media(max-height:800px)]:mt-4 [@media(max-height:800px)]:text-[clamp(1.65rem,4.4vw,3rem)]`}>
              <Words words={MISSION_HEAD} cls="m-word" />
            </p>
            <p className="m-fade mt-5 max-w-md text-[15px] leading-relaxed text-[#eef2f7]/80 sm:mt-7 sm:text-lg [@media(max-height:800px)]:mt-3 [@media(max-height:800px)]:text-xs [@media(max-height:800px)]:leading-[1.7]">
              To enable smarter decision-making and efficient operations through data, automation, and connected enterprise systems.
            </p>
            <Tags tags={MISSION_TAGS} cls="m-fade" />
          </article>

          <article className="panel v-panel" aria-labelledby="vision-title">
            <div className="v-fade flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a4f8b] text-white shadow-[0_0_0_8px_rgb(26_79_139/0.25)] sm:size-12 [@media(max-height:800px)]:size-8 [@media(max-height:800px)]:[&_svg]:size-5">
                <RocketIcon />
              </span>
              <h2 id="vision-title" className={`${display.className} text-lg text-[#8dbbea] sm:text-xl`}>
                Our Vision
              </h2>
            </div>
            <p className={`mt-6 ${display.className} text-[clamp(1.875rem,4.8vw,4.25rem)] font-semibold leading-[1.02] tracking-tight sm:mt-8 [@media(max-height:800px)]:mt-4 [@media(max-height:800px)]:text-[clamp(1.55rem,4vw,2.75rem)]`}>
              <Words words={VISION_HEAD} cls="v-word" />
            </p>
            <p className="v-fade mt-5 max-w-md text-[15px] leading-relaxed text-[#eef2f7]/80 sm:mt-7 sm:text-lg [@media(max-height:800px)]:mt-3 [@media(max-height:800px)]:text-xs [@media(max-height:800px)]:leading-[1.7]">
              To become a trusted digital transformation partner for organizations in emerging and global markets—helping them scale sustainably through technology, analytics, and innovation.
            </p>
            <Tags tags={VISION_TAGS} cls="v-fade" />
          </article>
        </div>
      </div>

      {/* Progress rail */}
      <div className="absolute inset-x-0 bottom-6 z-10 sm:bottom-8">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 text-xs sm:gap-5 sm:px-8 sm:text-sm lg:px-12">
        <span className="lab-m">Mission</span>
        <span className="relative block h-px w-24 overflow-hidden bg-white/20 sm:w-32">
          <span className="bar absolute inset-0 origin-left bg-[#f5a524]" />
        </span>
        <span className="lab-v">Vision</span>
        </div>
      </div>
    </section>
  );
}
