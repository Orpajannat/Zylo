"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--wz-display" });
const body = Inter({ subsets: ["latin"], variable: "--wz-body" });

const STATEMENT = "Your competitors have data; you should have answers.";
const SUPPORT =
  "As a results-focused data management company, we blend high-performance data engineering with practical execution to build scalable architectures that support long-term business clarity.";

const REASONS = [
  {
    title: "Industry Expertise",
    text: "Years of experience delivering enterprise-grade solutions.",
    detail: "We connect enterprise data strategy with practical delivery, shaping an approach around your industry, existing systems, and business goals.",
    cls: "md:col-span-2 lg:col-span-4 bg-[#0F2F57] text-white rounded-[2.5rem]",
    accent: "#00AEEF",
    spot: "rgba(255,255,255,0.14)",
    big: true,
  },
  {
    title: "Dedicated Team",
    text: "Certified professionals committed to your success.",
    detail: "Work with specialists who stay aligned with your team through planning, implementation, and handover, with clear communication at every step.",
    cls: "lg:col-span-2 bg-[#D5F0FC] text-[#0E2A4D] rounded-3xl",
    accent: "#17508F",
    spot: "rgba(255,255,255,0.5)",
  },
  {
    title: "Proven Results",
    text: "Track record of delivering measurable outcomes.",
    detail: "Start with clear business objectives, then connect data engineering and analysis to outcomes your team can review and act on.",
    cls: "lg:col-span-2 bg-white text-[#0E2A4D] ring-1 ring-[#0E2A4D]/10 rounded-3xl rounded-tr-[3rem]",
    accent: "#0A8FC9",
    spot: "rgba(0,174,239,0.12)",
  },
  {
    title: "Data Security",
    text: "Enterprise-level security protocols.",
    detail: "Make security part of the architecture, from data access and governance to the workflows that move information across your organization.",
    cls: "lg:col-span-2 bg-[#17508F] text-white rounded-3xl rounded-bl-[3rem]",
    accent: "#00AEEF",
    spot: "rgba(255,255,255,0.16)",
  },
  {
    title: "24/7 Support",
    text: "Round-the-clock technical support.",
    detail: "Keep essential data workflows moving with technical support and clear communication when your team needs help.",
    cls: "lg:col-span-2 bg-white text-[#0E2A4D] ring-1 ring-[#0E2A4D]/10 rounded-3xl",
    accent: "#0A8FC9",
    spot: "rgba(0,174,239,0.12)",
  },
  {
    title: "Scalable Solutions",
    text: "Future-proof systems that grow with your business.",
    detail: "Start with the capabilities you need today and expand your data architecture as users, workloads, and business priorities grow.",
    cls: "md:col-span-2 lg:col-span-6 bg-[#00AEEF] text-white rounded-[2.5rem]",
    accent: "#FFFFFF",
    spot: "rgba(255,255,255,0.3)",
    big: true,
  },
];

/* ------------------------------------------------------------------ */
/* Small animated graphics. `.d` = drawn on entry, `.a` = accent pop.  */
/* ------------------------------------------------------------------ */
const L = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" };

const ART = [
  // Industry Expertise: ever-widening rings
  (c) => (
    <g {...L}>
      <circle className="spin" cx="60" cy="60" r="55" strokeDasharray="3 8" opacity="0.7" />
      <circle className="d" cx="60" cy="60" r="40" />
      <circle className="d" cx="60" cy="60" r="25" />
      <circle className="a" cx="60" cy="60" r="10" fill={c} stroke="none" />
    </g>
  ),
  // Dedicated Team: three linked people
  (c) => (
    <g {...L}>
      <path className="d" d="M60 28 L30 84 L90 84 Z" />
      {[
        [60, 28],
        [30, 84],
        [90, 84],
      ].map(([x, y]) => (
        <circle key={x} className="a" cx={x} cy={y} r="11" fill={c} stroke="none" />
      ))}
    </g>
  ),
  // Proven Results: a gauge whose needle lands in the green zone
  (c) => (
    <g {...L}>
      <path className="d" d="M14 86 A46 46 0 0 1 106 86" />
      <path className="d" d="M60 36 V44 M26 52 L32 57 M94 52 L88 57" />
      <line className="needle" x1="60" y1="86" x2="60" y2="46" stroke={c} strokeWidth="4" />
      <circle className="a" cx="60" cy="86" r="7" fill={c} stroke="none" />
    </g>
  ),
  // Data Security: shield, check, protective pulse
  (c) => (
    <g {...L}>
      <path className="pulse" d="M60 12 L100 26 V58 C100 82 82 98 60 108 C38 98 20 82 20 58 V26 Z" stroke={c} opacity="0.7" />
      <path className="d" d="M60 12 L100 26 V58 C100 82 82 98 60 108 C38 98 20 82 20 58 V26 Z" />
      <path className="d" d="M42 60 L55 73 L80 46" stroke={c} />
    </g>
  ),
  // 24/7 Support: a clock hand that never stops
  (c) => (
    <g {...L}>
      <circle className="d" cx="60" cy="60" r="48" />
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * 30 * Math.PI) / 180;
        const p = (r) => `${(60 + Math.sin(a) * r).toFixed(1)} ${(60 - Math.cos(a) * r).toFixed(1)}`;
        return <path key={k} className="d" d={`M${p(38)} L${p(43)}`} />;
      })}
      <line className="hand" x1="60" y1="60" x2="60" y2="24" stroke={c} strokeWidth="4" />
      <circle className="a" cx="60" cy="60" r="6" fill={c} stroke="none" />
    </g>
  ),
  // Scalable Solutions: growing bars and a rising arrow
  (c) => (
    <g {...L}>
      {[16, 28, 42, 58, 76].map((h, i) => (
        <rect key={i} className="bar" x={14 + i * 20} y={108 - h} width="12" height={h} rx="3" fill={i > 2 ? c : "currentColor"} stroke="none" opacity={i > 2 ? 1 : 0.85} />
      ))}
      <path className="d" d="M12 70 L48 52 L66 60 L108 18 M92 18 H108 V34" />
    </g>
  ),
];

function Words({ text }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="wz-word mr-[0.28em] inline-block">
      {w}
    </span>
  ));
}

export default function WhyZylo() {
  const root = useRef(null);
  const popup = useRef(null);
  const opener = useRef(null);
  const motion = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = (i, button) => {
    opener.current = button;
    setActiveIndex(i);
    setIsOpen(true);
  };

  const closePopup = () => {
    setIsOpen(false);
    opener.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    const panel = popup.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let focusFrame;

    const position = () => {
      const tile = root.current.querySelectorAll(".wz-tile")[activeIndex];
      const rect = tile.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight;
      const panelWidth = panel.offsetWidth;
      const panelHeight = panel.offsetHeight;
      let left = rect.right + 16;
      let top = rect.top;

      if (width < 640) {
        left = (width - panelWidth) / 2;
        top = height - panelHeight - 16;
      } else {
        if (left + panelWidth > width - 16) {
          left = rect.left - panelWidth - 16;
          if (left < 16) {
            left = rect.right - panelWidth;
            top = rect.bottom + 12;
            if (top + panelHeight > height - 16) top = rect.top - panelHeight - 12;
          }
        }
      }
      gsap.set(panel, {
        left: gsap.utils.clamp(16, Math.max(16, width - panelWidth - 16), left),
        top: gsap.utils.clamp(16, Math.max(16, height - panelHeight - 16), top),
      });
    };

    if (isOpen) position();
    const tween = gsap.to(panel, {
      autoAlpha: isOpen ? 1 : 0,
      y: isOpen ? 0 : 10,
      scale: isOpen ? 1 : 0.97,
      duration: reduced ? 0 : 0.25,
      ease: "power2.out",
      overwrite: true,
    });
    const contentTween = isOpen ? gsap.fromTo(panel.querySelector(".wz-popup-content"),
      { opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 },
      { opacity: 1, y: 0, duration: reduced ? 0 : 0.35, ease: "power2.out", overwrite: true },
    ) : null;

    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(position);
    };
    const onScroll = () => {
      const tile = root.current.querySelectorAll(".wz-tile")[activeIndex];
      const rect = tile.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) setIsOpen(false);
      else onResize();
    };

    let observer;
    if (isOpen) {
      window.addEventListener("resize", onResize);
      window.addEventListener("scroll", onScroll, { passive: true });
      observer = new ResizeObserver(onResize);
      observer.observe(panel);
      focusFrame = requestAnimationFrame(() => panel.querySelector("button").focus({ preventScroll: true }));
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(focusFrame);
      tween.kill();
      contentTween?.kill();
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event) => {
      if (!popup.current.contains(event.target) && !root.current.querySelector(".wz-grid").contains(event.target.closest("[data-reason-button]"))) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        opener.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  // soft light that follows the cursor inside a tile
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const mm = gsap.matchMedia(el);

    mm.add("(prefers-reduced-motion: no-preference)", (context, contextSafe) => {
      /* 1. The statement reads itself as you scroll */
      gsap.fromTo(
        ".wz-word",
        { opacity: 0.35 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ".wz-intro", start: "top 75%", end: "bottom 45%", scrub: true },
        }
      );

      /* 2. Each tile enters when it reaches the viewport. */
      const tiles = gsap.utils.toArray(".wz-tile");
      tiles.forEach((tile, i) => {
        gsap.from(tile, {
          x: i % 2 ? 20 : -20,
          y: 36,
          rotation: i % 2 ? 1.5 : -1.5,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: tile, start: "top 94%", once: true },
        });
      });

      /* 3. Each tile's graphic draws once, then keeps moving */
      tiles.forEach((tile) => {
        tile.querySelectorAll(".d").forEach((p) => {
          const len = p.getTotalLength();
          p.dataset.len = len;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
      });
      gsap.set(".wz-tile .a", { opacity: 0 });
      gsap.set(".wz-tile .bar", { scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(".wz-tile .needle", { rotation: -70, svgOrigin: "60 86" });

      const loops = [
        (t) => gsap.to(t.querySelector(".spin"), { rotation: 360, svgOrigin: "60 60", duration: 22, ease: "none", repeat: -1, paused: true }),
        (t) =>
          gsap.to(t.querySelectorAll(".a"), { scale: 1.2, transformOrigin: "50% 50%", duration: 1.5, yoyo: true, repeat: -1, stagger: 0.25, ease: "sine.inOut", delay: 1.4, paused: true }),
        (t) => gsap.timeline({ repeat: -1, paused: true }).to(t.querySelector(".needle"), { rotation: 38, duration: 1.6, ease: "power2.out" }).to(t.querySelector(".needle"), { rotation: 24, duration: 2.4, ease: "sine.inOut" }).to(t.querySelector(".needle"), { rotation: 38, duration: 2.4, ease: "sine.inOut" }),
        (t) => gsap.to(t.querySelector(".pulse"), { scale: 1.14, opacity: 0, transformOrigin: "50% 50%", duration: 1.6, ease: "power1.out", repeat: -1, paused: true }),
        (t) => gsap.to(t.querySelector(".hand"), { rotation: 360, svgOrigin: "60 60", duration: 12, ease: "none", repeat: -1, paused: true }),
        (t) => gsap.fromTo(t.querySelectorAll(".bar"), { scaleY: 0.75 }, { scaleY: 1, duration: 1.5, stagger: 0.1, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.3, paused: true, immediateRender: false }),
      ];

      const animations = [];
      const visible = tiles.map(() => false);
      const orbs = gsap.to(".wz-orb", { y: -28, x: 14, scale: 1.08, duration: 7, stagger: 1, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true });
      let sectionVisible = false;
      const syncMotion = () => {
        animations.forEach((animation, i) => animation?.paused(document.hidden || !visible[i]));
        orbs.paused(document.hidden || !sectionVisible);
      };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.target === el) sectionVisible = entry.isIntersecting;
          else visible[tiles.indexOf(entry.target)] = entry.isIntersecting;
        });
        syncMotion();
      });
      observer.observe(el);
      tiles.forEach((tile) => observer.observe(tile));
      document.addEventListener("visibilitychange", syncMotion);

      motion.current = contextSafe((i, hover) => {
        gsap.to(tiles[i].querySelector(".wz-graphic"), { y: hover ? -6 : 0, scale: hover ? 1.04 : 1, duration: 0.4, ease: "power2.out", overwrite: "auto" });
        gsap.to(tiles[i].querySelector(".wz-card-arrow"), { x: hover ? 3 : 0, y: hover ? -3 : 0, duration: 0.3, overwrite: "auto" });
      });

      tiles.forEach((tile, i) => {
        ScrollTrigger.create({
          trigger: tile,
          start: "top 88%",
          once: true,
          onEnter: contextSafe(() => {
            gsap.to(tile.querySelectorAll(".d"), { strokeDashoffset: 0, duration: 1, stagger: 0.05, ease: "power2.out" });
            gsap.to(tile.querySelectorAll(".a"), { opacity: 1, duration: 0.01, delay: 0.55 });
            gsap.from(tile.querySelectorAll(".a"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, delay: 0.55, stagger: 0.08, ease: "back.out(2.4)" });
            if (i === 5) gsap.to(tile.querySelectorAll(".bar"), { scaleY: 1, duration: 0.7, stagger: 0.1, ease: "back.out(1.6)" });
            animations[i] = loops[i](tile);
            syncMotion();
          }),
        });
      });
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", syncMotion);
        motion.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="wz-heading"
      className={`${display.variable} ${body.variable} relative overflow-x-clip bg-[#F4F7FA] py-12 font-[family-name:var(--wz-body)] text-[#0E2A4D] sm:py-16 lg:py-24`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="wz-orb absolute -left-32 top-40 size-80 rounded-full bg-[#00AEEF]/10 blur-[80px] sm:size-96" />
        <span className="wz-orb absolute -right-32 bottom-24 size-80 rounded-full bg-[#17508F]/10 blur-[80px] sm:size-96" />
      </div>
      <div className="container relative mx-auto min-w-0 px-4 sm:px-6">
        {/* Opening statement */}
        <div className="wz-intro">
          <h2
            id="wz-heading"
            className="font-[family-name:var(--wz-display)] text-2xl font-semibold tracking-tight text-[#17508F] md:text-3xl"
          >
            Why Work with Zylo?
          </h2>
          <p className="mt-5 max-w-5xl font-[family-name:var(--wz-display)] text-[clamp(1.875rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-tight [overflow-wrap:anywhere] sm:mt-6">
            <Words text={STATEMENT} />
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 sm:mt-7 md:text-xl md:leading-9">
            <Words text={SUPPORT} />
          </p>
        </div>

        {/* Reasons */}
        <div className="wz-grid mt-10 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-6">
          {REASONS.map((r, i) => {
            const Art = ART[i];
            return (
              <article
                key={r.title}
                onPointerMove={spot}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") motion.current?.(i, true); }}
                onPointerLeave={() => motion.current?.(i, false)}
                onFocus={() => motion.current?.(i, true)}
                onBlur={() => motion.current?.(i, false)}
                className={`wz-tile group relative flex min-h-[20rem] min-w-0 flex-col overflow-hidden p-5 shadow-[0_10px_35px_-20px_rgba(14,42,77,0.25)] transition-shadow duration-300 hover:shadow-[0_22px_50px_-24px_rgba(14,42,77,0.38)] motion-reduce:transition-none sm:p-6 md:min-h-[22rem] md:p-8 ${r.cls}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${r.spot}, transparent 65%)` }}
                />
                <div className="relative mb-6 flex items-start justify-between gap-4">
                  <span className="pt-1 text-xs font-semibold tracking-[0.18em] opacity-60" aria-hidden="true">0{i + 1}</span>
                  <svg
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                    className={`wz-graphic aspect-square h-auto w-24 max-w-[55%] shrink-0 md:w-28 ${r.big ? "lg:w-36" : ""}`}
                  >
                    {Art(r.accent)}
                  </svg>
                </div>
                <div className="relative mt-auto min-w-0">
                  <h3 className="font-[family-name:var(--wz-display)] text-xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-2xl md:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-base leading-7 opacity-90">{r.text}</p>
                  <button
                    type="button"
                    data-reason-button
                    aria-controls="wz-popup"
                    aria-expanded={isOpen && activeIndex === i}
                    aria-label={`Explore ${r.title}`}
                    onClick={(event) => openPopup(i, event.currentTarget)}
                    className="mt-5 inline-flex min-h-11 max-w-full items-center justify-between gap-3 rounded-full border border-current/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none"
                  >
                    <span className="min-w-0 break-words">Explore benefit</span>
                    <svg className="wz-card-arrow size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10" /></svg>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div
        ref={popup}
        id="wz-popup"
        role="dialog"
        aria-modal="false"
        aria-labelledby="wz-popup-heading"
        aria-describedby="wz-popup-description"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="fixed left-0 top-0 z-[60] max-h-[calc(100dvh-2rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-[#17508F]/15 bg-white p-4 text-[#0E2A4D] shadow-[0_24px_80px_-20px_rgba(14,42,77,0.4)] sm:p-5"
        style={{ visibility: "hidden", opacity: 0 }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17508F]">
            <span className="size-2 rounded-full bg-[#00AEEF]" />
            In focus
          </span>
          <button type="button" onClick={closePopup} aria-label="Close benefit details" className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-full text-[#17508F] transition-colors hover:bg-[#EEF3F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F]">
            <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
          </button>
        </div>
        <div className="wz-popup-content">
          <p className="mt-2 text-xs font-medium text-[#17508F]/65">0{activeIndex + 1} / 0{REASONS.length}</p>
          <h3 id="wz-popup-heading" className="mt-2 font-[family-name:var(--wz-display)] text-2xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{REASONS[activeIndex].title}</h3>
          <p id="wz-popup-description" className="mt-3 text-sm leading-6 text-[#0E2A4D]/80">{REASONS[activeIndex].detail}</p>
          <div className="mt-5 h-1 w-12 rounded-full bg-[#00AEEF]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
