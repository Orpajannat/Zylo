"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Image from "next/image";
import styles from "./BuildingFuture.module.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--bf-display" });
const body = Inter({ subsets: ["latin"], variable: "--bf-body" });

/* One colour world per stage. The whole section blends between them on scroll. */
const THEMES = [
  { bg: "#F3F6FA", fg: "#0E2A4D", accent: "#17508F", card: "rgba(255,255,255,0.88)", line: "rgba(14,42,77,0.12)" },
  { bg: "#0F2F57", fg: "#EAF3FC", accent: "#00AEEF", card: "rgba(15,47,87,0.86)", line: "rgba(234,243,252,0.18)" },
  { bg: "#E3F4FC", fg: "#0E2A4D", accent: "#17508F", card: "rgba(255,255,255,0.88)", line: "rgba(14,42,77,0.12)" },
];
const toVars = (t, prefix = "--bf-") => ({
  [`${prefix}bg`]: t.bg,
  [`${prefix}fg`]: t.fg,
  [`${prefix}accent`]: t.accent,
  [`${prefix}card`]: t.card,
  [`${prefix}line`]: t.line,
});

const STAGES = [
  {
    step: "Integrate",
    background: "/image/building-future/integration.webp",
    title: "Unified Enterprise Integration",
    text: "Zylo removes legacy silos by deploying connected enterprise platforms designed for end-to-end visibility. Using Odoo ERP as a core foundation, we integrate finance, sales, operations, and manufacturing into a single enterprise data environment.",
  },
  {
    step: "Predict",
    background: "/image/building-future/prediction.webp",
    title: "Intelligent Predictive Insights",
    text: "We help organizations move beyond static reports toward forward-looking analysis. By applying AI-driven analytics and Zylo's proprietary product Pulse, our AI data solution transforms complex datasets into clear strategic signals.",
  },
  {
    step: "Scale",
    background: "/image/building-future/scaling.webp",
    title: "Sustainable Data Scaling",
    text: "Our architectures are engineered for growth, accommodating massive volumes through robust engineering. We ensure your data platform remains resilient, supporting long-term expansion via advanced Big Data governance and secure ETL pipelines.",
  },
];

const ACCENT = { stroke: "var(--bf-accent)" };
const FG = { fill: "var(--bf-fg)" };
const BARS = Array.from({ length: 12 }, (_, i) => 36 + i * i * 1.7);

/* ---------------- Visual 1: modules converge into one ERP core ---------------- */
function Integration() {
  const nodes = [
    { label: "Finance", x: 22, y: 52 },
    { label: "Sales", x: 382, y: 52 },
    { label: "Operations", x: 22, y: 272 },
    { label: "Manufacturing", x: 382, y: 272 },
  ];
  const paths = [
    "M138 70 C 190 76, 205 140, 232 162",
    "M382 70 C 330 76, 315 140, 288 162",
    "M138 290 C 190 284, 205 220, 232 198",
    "M382 290 C 330 284, 315 220, 288 198",
  ];
  return (
    <svg viewBox="0 0 520 360" className="h-auto w-full max-h-[34svh] md:max-h-[56svh]" role="img" aria-label="Finance, sales, operations and manufacturing connected into Odoo ERP">
      {paths.map((d) => (
        <path key={d} d={d} className="v1-path" fill="none" strokeWidth="2" strokeLinecap="round" style={ACCENT} />
      ))}
      {nodes.map((n) => (
        <g key={n.label} className="v1-node">
          <rect x={n.x} y={n.y} width="116" height="36" rx="18" style={{ fill: "var(--bf-card)", stroke: "var(--bf-accent)" }} strokeWidth="1.5" />
          <text x={n.x + 58} y={n.y + 23} textAnchor="middle" fontSize="13" fontWeight="600" style={FG}>
            {n.label}
          </text>
        </g>
      ))}
      <circle className="v1-ring" cx="260" cy="180" r="42" fill="none" strokeWidth="2" stroke="#00AEEF" />
      <g className="v1-hub">
        <circle cx="260" cy="180" r="42" style={{ fill: "var(--bf-accent)" }} />
        <text x="260" y="185" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
          Odoo ERP
        </text>
      </g>
    </svg>
  );
}

/* ---------------- Visual 2: history becomes a forecast ---------------- */
function Prediction() {
  return (
    <svg viewBox="0 0 520 360" className="h-auto w-full max-h-[34svh] md:max-h-[56svh]" role="img" aria-label="A line chart where past data continues into a forecast with a Pulse signal">
      {[100, 180, 260].map((y) => (
        <line key={y} x1="40" x2="480" y1={y} y2={y} strokeWidth="1" style={{ stroke: "var(--bf-line)" }} />
      ))}
      <line x1="40" x2="480" y1="300" y2="300" strokeWidth="1.5" style={{ stroke: "var(--bf-line)" }} />
      <path className="v2-band" d="M240 196 L480 24 L480 100 Z" fill="#00AEEF" opacity="0.2" />
      <line className="v2-now" x1="240" x2="240" y1="196" y2="300" strokeDasharray="4 5" strokeWidth="1.5" style={{ stroke: "var(--bf-fg)" }} opacity="0.5" />
      <path className="v2-hist" d="M40 252 C 80 242, 100 266, 140 234 S 200 214, 240 196" fill="none" strokeWidth="3" strokeLinecap="round" style={{ stroke: "var(--bf-fg)" }} />
      <path className="v2-fore" d="M240 196 C 290 180, 330 140, 370 108 S 440 66, 480 50" fill="none" strokeWidth="4" strokeLinecap="round" stroke="#00AEEF" />
      <text className="v2-now" x="240" y="322" textAnchor="middle" fontSize="12" style={FG} opacity="0.7">
        Today
      </text>
      <g className="v2-sig">
        <circle cx="480" cy="50" r="14" fill="#00AEEF" opacity="0.25" />
        <circle cx="480" cy="50" r="6" fill="#00AEEF" />
        <text x="466" y="86" textAnchor="end" fontSize="13" fontWeight="700" style={FG}>
          Pulse signal
        </text>
      </g>
    </svg>
  );
}

/* ---------------- Visual 3: volume grows through a governed pipeline ---------------- */
function Scaling() {
  return (
    <svg viewBox="0 0 520 360" className="h-auto w-full max-h-[34svh] md:max-h-[56svh]" role="img" aria-label="Growing data volume flowing through a secure ETL pipeline">
      {BARS.map((h, i) => (
        <rect key={i} className="v3-bar" x={44 + i * 38} y={250 - h} width="22" height={h} rx="4" fill={i > 7 ? "#00AEEF" : "var(--bf-accent)"} />
      ))}
      <line className="v3-line" x1="60" x2="460" y1="306" y2="306" strokeWidth="2" style={ACCENT} />
      {[
        { x: 60, label: "Sources", a: "start" },
        { x: 260, label: "Secure ETL", a: "middle" },
        { x: 460, label: "Governed platform", a: "end" },
      ].map((n) => (
        <g key={n.label} className="v3-node">
          <circle cx={n.x} cy="306" r="8" style={{ fill: "var(--bf-card)", stroke: "var(--bf-accent)" }} strokeWidth="2.5" />
          <text x={n.x} y="336" textAnchor={n.a} fontSize="12" fontWeight="600" style={FG}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

const VISUALS = [Integration, Prediction, Scaling];

function StageBackground({ stage, index, className = "" }) {
  return (
    <div
      className={`${styles.background} ${className}`}
      style={{ "--bf-image-tint": THEMES[index].bg }}
      aria-hidden="true"
    >
      <Image src={stage.background} alt="" fill sizes="100vw" className={styles.backgroundImage} />
    </div>
  );
}

export default function BuildingFuture() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const siteHeader = document.querySelector("body > header");
    let ctx;
    let resizeFrame;
    let disposed = false;

    function setup() {
      if (disposed) return;
      ctx?.revert();
      Object.entries(toVars(THEMES[0])).forEach(([key, value]) => el.style.setProperty(key, value));
      const headerHeight = Math.ceil(siteHeader?.getBoundingClientRect().height || 0);
      el.style.setProperty("--bf-header-height", `${headerHeight}px`);
      el.dataset.layout = "sliding";

      // Measure every stage before pinning: short screens and enlarged text must
      // remain fully readable. Recheck on resize, font load and motion changes.
      const fits = [...el.querySelectorAll(`.${styles.panelContent}`)].every(
        (panel) => panel.scrollHeight <= panel.clientHeight + 1,
      );
      if (motionQuery.matches || !fits) el.dataset.layout = "stacked";

      ctx = gsap.context(() => {
        const q = gsap.utils.toArray;
        const track = el.querySelector(".bf-track");
        const steps = q(".bf-step");
        const backgrounds = q(".bf-background");

        /* Compact/reduced-motion layouts use the same content in a natural flow. */
        if (el.dataset.layout === "stacked") return;

        /* Hidden starting states */
        q(".v1-path, .v2-hist, .v2-fore, .v3-line").forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.set(".v1-node, .v1-hub, .v3-node, .v2-sig", { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(".v1-ring", { opacity: 0, scale: 1, transformOrigin: "50% 50%" });
        gsap.set(".v2-band, .v2-now", { opacity: 0 });
        gsap.set(".v3-bar", { scaleY: 0, transformOrigin: "50% 100%" });
        gsap.set(steps.slice(1), { opacity: 0.4 });
        gsap.set(".bf-rail-fill", { scaleX: 0, transformOrigin: "left center" });

        /* Opening moment: the modules connect to the ERP core, once, on entry */
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } })
          .to(".v1-hub", { scale: 1, duration: 0.6, ease: "back.out(1.6)" })
          .to(".v1-node", { scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.6)" }, 0.2)
          .to(".v1-path", { strokeDashoffset: 0, duration: 0.9, stagger: 0.1, ease: "power2.out" }, 0.5)
          .fromTo(".v1-ring", { opacity: 0.8, scale: 1 }, { opacity: 0, scale: 1.9, duration: 0.9, ease: "power2.out" }, 1.2);

        /* Scrubbed story: pin, slide, recolour, draw */
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "building-future",
            trigger: el,
            start: () => `top top+=${Math.ceil(siteHeader?.getBoundingClientRect().height || 0)}`,
            end: () => `+=${el.clientHeight * 4}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(".bf-rail-fill", { scaleX: 1, duration: 4 }, 0);

        // Integrate -> Predict
        tl.to(track, { xPercent: -33.3333, ease: "power2.inOut", duration: 0.6 }, 0.5)
          .to(backgrounds[1], { opacity: 1, duration: 0.6 }, 0.5)
          .fromTo(el, toVars(THEMES[0]), { ...toVars(THEMES[1]), immediateRender: false, ease: "power2.inOut", duration: 0.6 }, 0.5)
          .to(steps[0], { opacity: 0.4, duration: 0.2 }, 0.5)
          .to(steps[1], { opacity: 1, duration: 0.2 }, 0.7)
          .to(".v2-hist", { strokeDashoffset: 0, duration: 0.45 }, 1.15)
          .to(".v2-now", { opacity: 0.6, duration: 0.15 }, 1.55)
          .to(".v2-band", { opacity: 0.2, duration: 0.3 }, 1.6)
          .to(".v2-fore", { strokeDashoffset: 0, duration: 0.5 }, 1.6)
          .to(".v2-sig", { scale: 1, ease: "back.out(2)", duration: 0.25 }, 2.05);

        // Predict -> Scale
        tl.to(track, { xPercent: -66.6667, ease: "power2.inOut", duration: 0.6 }, 2.3)
          .to(backgrounds[2], { opacity: 1, duration: 0.6 }, 2.3)
          .fromTo(el, toVars(THEMES[1]), { ...toVars(THEMES[2]), immediateRender: false, ease: "power2.inOut", duration: 0.6 }, 2.3)
          .to(steps[1], { opacity: 0.4, duration: 0.2 }, 2.3)
          .to(steps[2], { opacity: 1, duration: 0.2 }, 2.5)
          .to(".v3-bar", { scaleY: 1, ease: "power2.out", duration: 0.4, stagger: 0.04 }, 2.95)
          .to(".v3-line", { strokeDashoffset: 0, duration: 0.4 }, 3.3)
          .to(".v3-node", { scale: 1, ease: "back.out(2)", duration: 0.25, stagger: 0.12 }, 3.4)
          .to({}, { duration: 0.35 }, 3.65);
      }, el);
      ScrollTrigger.refresh();
      if (el.dataset.layout === "stacked" || !ScrollTrigger.getById("building-future")?.progress) {
        Object.entries(toVars(THEMES[0])).forEach(([key, value]) => el.style.setProperty(key, value));
      }
    }

    function scheduleSetup() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(setup);
    }

    setup();
    window.addEventListener("resize", scheduleSetup);
    motionQuery.addEventListener("change", scheduleSetup);
    const headerObserver = new ResizeObserver(scheduleSetup);
    if (siteHeader) headerObserver.observe(siteHeader);
    document.fonts.ready.then(() => { if (!disposed) scheduleSetup(); });

    return () => {
      disposed = true;
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", scheduleSetup);
      motionQuery.removeEventListener("change", scheduleSetup);
      headerObserver.disconnect();
      ctx?.revert();
      delete el.dataset.layout;
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="bf-heading"
      className={`${styles.root} ${display.variable} ${body.variable} bg-[var(--bf-bg)] font-[family-name:var(--bf-body)] text-[var(--bf-fg)]`}
      style={toVars(THEMES[0])}
    >
      <div className={styles.backgrounds} aria-hidden="true">
        {STAGES.map((stage, index) => (
          <StageBackground key={stage.step} stage={stage} index={index} className="bf-background" />
        ))}
      </div>
      {/* Header */}
      <header className={`${styles.header} container mx-auto`}>
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="bf-heading"
            className={`${styles.heading} max-w-[16ch] font-[family-name:var(--bf-display)] font-semibold leading-[1.05] tracking-tight`}
          >
            Building a Scalable, Data-Driven Future
          </h2>
          <p className="max-w-xs text-sm leading-6 opacity-70 md:text-base">
            Navigating your journey from raw information to strategic business intelligence.
          </p>
        </div>
      </header>

      {/* Sliding stages */}
      <div className="bf-viewport min-h-0 flex-1 overflow-hidden">
        <div className="bf-track flex h-full w-[300%]">
          {STAGES.map((s, i) => {
            const Visual = VISUALS[i];
            return (
              <article
                key={s.title}
                className="bf-panel"
                style={toVars(THEMES[i], "--bf-stage-")}
              >
                <StageBackground stage={s} index={i} className={styles.panelBackground} />
                <div className={`${styles.panelContent} container mx-auto`}>
                  <div className="min-w-0 max-w-lg">
                    <h3 className={`${styles.stageHeading} font-[family-name:var(--bf-display)] font-semibold leading-tight tracking-tight text-[var(--bf-accent)]`}>
                      {s.title}
                    </h3>
                    <p className={`${styles.stageText} mt-3 text-sm leading-6 md:mt-5 md:text-lg md:leading-8`}>{s.text}</p>
                  </div>
                  <div className={`${styles.visual} w-full max-w-xl rounded-2xl border border-[var(--bf-line)] bg-[var(--bf-card)] p-3 md:justify-self-end md:p-6`}>
                    <Visual />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Progress */}
      <nav className="bf-nav container mx-auto" aria-hidden="true">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--bf-line)]">
          <div className="bf-rail-fill h-full w-full bg-[var(--bf-accent)]" />
        </div>
        <div className="mt-3 flex justify-between text-sm font-medium">
          {STAGES.map((s) => (
            <span key={s.step} className="bf-step">
              {s.step}
            </span>
          ))}
        </div>
      </nav>
    </section>
  );
}
