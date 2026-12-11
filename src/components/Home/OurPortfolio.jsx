"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--op-display" });
const body = Inter({ subsets: ["latin"], variable: "--op-body" });

/* Add more projects here. Artwork and colours cycle every 3 projects. */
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

const STATUS = ["Planning", "Building", "Testing", "Delivered"];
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
      <rect className="sel" x="0" y="0" width="126" height="96" rx="20" fill="none" strokeWidth="5" style={{ stroke: "var(--op-accent)" }} />
    </svg>
  );
}
const ARTS = [CloudArt, AnalyticsArt, ErpArt];

/* ------------------------------------------------------------------ */
/* Live loops: they run forever, independent of scroll                  */
/* ------------------------------------------------------------------ */
const LIVE = [
  // packets hop from the racks into the cloud
  (s) => {
    gsap.utils.toArray(".led", s).forEach((l, i) => gsap.to(l, { opacity: 0.15, duration: 0.35 + i * 0.12, repeat: -1, yoyo: true, ease: "none" }));
    gsap.utils.toArray(".pk", s).forEach((p, i) => {
      const y0 = 132 + (i % 4) * 58;
      gsap.set(p, { x: 168, y: y0 });
      gsap
        .timeline({ repeat: -1, delay: i * 0.42 })
        .fromTo(p, { x: 168, y: y0 }, { x: 410, y: 188, duration: 1.6, ease: "none" }, 0)
        .fromTo(p.firstChild, { y: 0 }, { y: -58, duration: 0.4, ease: "power2.out", yoyo: true, repeat: 3 }, 0)
        .to(p, { opacity: 1, duration: 0.12 }, 0)
        .to(p, { opacity: 0, duration: 0.15 }, 1.45)
        .to(s.querySelector(".cloud"), { scale: 1.06, svgOrigin: "475 185", duration: 0.1, yoyo: true, repeat: 1 }, 1.6);
    });
  },
  // bars that never sit still, a trend that keeps redrawing, jumping dots
  (s) => {
    gsap.utils.toArray(".bar", s).forEach((b, i) => {
      gsap.set(b, { scaleY: gsap.utils.random(0.25, 1), transformOrigin: "50% 100%" });
      gsap.to(b, { scaleY: () => gsap.utils.random(0.2, 1), duration: () => gsap.utils.random(0.7, 1.3), ease: "back.out(2.2)", repeat: -1, repeatRefresh: true, repeatDelay: 0.15, delay: i * 0.08 });
    });
    const tr = s.querySelector(".trend");
    const tip = s.querySelector(".tip");
    const len = tr.getTotalLength();
    gsap
      .timeline({ repeat: -1 })
      .set([tr, tip], { opacity: 1 })
      .fromTo(tr, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" })
      .fromTo(tip, { scale: 0 }, { scale: 1, svgOrigin: "560 86", duration: 0.5, ease: "back.out(3)" })
      .to({}, { duration: 0.9 })
      .to([tr, tip], { opacity: 0, duration: 0.3 });
    gsap.utils.toArray(".bob", s).forEach((c, i) => gsap.to(c, { y: 22, duration: 0.55 + i * 0.15, yoyo: true, repeat: -1, ease: "bounce.out" }));
  },
  // a selector that hops module to module, each one bouncing as it lands
  (s) => {
    const mods = gsap.utils.toArray(".mod", s);
    const sel = s.querySelector(".sel");
    const order = [0, 1, 2, 5, 4, 3];
    gsap.set(sel, { x: MODS[0].x - 8, y: MODS[0].y - 8 });
    gsap.to(s.querySelector(".flow"), { strokeDashoffset: -26, duration: 0.8, ease: "none", repeat: -1 });
    const tl = gsap.timeline({ repeat: -1 });
    order.forEach((k) => {
      tl.to(sel, { x: MODS[k].x - 8, y: MODS[k].y - 8, duration: 0.4, ease: "back.out(2.6)" })
        .to(mods[k], { scale: 1.14, svgOrigin: `${MODS[k].x + 55} ${MODS[k].y + 40}`, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, "<0.15")
        .to({}, { duration: 0.35 });
    });
  },
];

export default function OurPortfolio() {
  const root = useRef(null);
  const trigger = useRef(null);
  const activeRef = useRef(0);
  const n = PROJECTS.length;

  const goTo = (i) => {
    const st = trigger.current;
    if (!st) return;
    const k = Math.max(0, Math.min(n - 1, i));
    window.scrollTo({ top: st.start + ((k + 0.35) / n) * (st.end - st.start), behavior: "smooth" });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const mm = gsap.matchMedia(el);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scenes = gsap.utils.toArray(".op-scene");
      const dots = gsap.utils.toArray(".op-dot");
      const letters = gsap.utils.toArray(".op-letter");
      const counter = el.querySelector(".op-counter");
      gsap.set(el, themeVars(THEMES[0]));
      gsap.set(scenes.slice(1), { autoAlpha: 0 });

      /* Headline letters jump in, then keep hopping in a wave */
      gsap.from(letters, {
        y: 70,
        opacity: 0,
        rotation: () => gsap.utils.random(-30, 30),
        stagger: 0.04,
        duration: 0.8,
        ease: "back.out(3)",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
      gsap
        .timeline({ repeat: -1, repeatDelay: 3.5, delay: 3 })
        .to(letters, { y: -16, duration: 0.22, stagger: 0.05, yoyo: true, repeat: 1, ease: "power1.out" });

      /* Every scene is alive from the start */
      scenes.forEach((s, h) => LIVE[h % 3](s));

      /* Live popup: a status toast that pops, bobs, bursts and fades, forever */
      const toast = el.querySelector(".op-toast");
      const tTitle = el.querySelector(".op-toast-title");
      const tStatus = el.querySelector(".op-toast-status");
      const tCheck = el.querySelector(".op-toast-check");
      const sparks = gsap.utils.toArray(".op-spark");
      let step = 0;
      gsap
        .timeline({ repeat: -1, delay: 1.2 })
        .call(() => {
          const s = STATUS[step % STATUS.length];
          tTitle.textContent = PROJECTS[activeRef.current].subtitle;
          tStatus.textContent = s;
          gsap.set(tCheck, { opacity: s === "Delivered" ? 1 : 0 });
          step += 1;
        })
        .fromTo(toast, { autoAlpha: 0, y: -26, scale: 0.7, rotation: -5 }, { autoAlpha: 1, y: 0, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2.8)" })
        .call(() => {
          if (tStatus.textContent === "Delivered")
            gsap.fromTo(
              sparks,
              { x: 0, y: 0, scale: 1, opacity: 1 },
              { x: () => gsap.utils.random(-90, 90), y: () => gsap.utils.random(-70, 70), scale: 0, opacity: 0, duration: 0.9, ease: "power2.out" }
            );
        })
        .to(toast, { y: -5, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" })
        .to(toast, { autoAlpha: 0, y: -18, scale: 0.9, duration: 0.35, ease: "power2.in" })
        .to({}, { duration: 0.6 });

      /* Scroll director: pin, zoom through to the next project, recolour everything */
      const setActive = (idx) => {
        if (idx === activeRef.current && dots[idx]?.dataset.on) return;
        activeRef.current = idx;
        counter.textContent = `${idx + 1} / ${n}`;
        dots.forEach((d, k) => {
          d.dataset.on = k === idx ? "1" : "";
          gsap.to(d, { width: k === idx ? 30 : 10, opacity: k === idx ? 1 : 0.35, duration: 0.35, ease: "back.out(2)", overwrite: "auto" });
        });
      };
      setActive(0);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: `+=${n * 110}%`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n + 0.1))),
        },
      });
      trigger.current = tl.scrollTrigger;

      scenes.forEach((s, h) => {
        tl.fromTo(s.querySelector(".op-big"), { xPercent: 14 }, { xPercent: -14, duration: 1 }, h);
        tl.fromTo(s.querySelector(".op-art"), { yPercent: 6 }, { yPercent: -6, duration: 1 }, h);
        if (h < n - 1) {
          tl.to(s, { autoAlpha: 0, scale: 0.86, rotation: -2, duration: 0.2, ease: "power2.in" }, h + 0.8)
            .fromTo(scenes[h + 1], { autoAlpha: 0, scale: 1.18, rotation: 2 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.2, ease: "power2.out" }, h + 0.8)
            .to(el, { ...themeVars(THEMES[(h + 1) % 3]), duration: 0.2, ease: "power1.inOut" }, h + 0.8);
        }
      });
      tl.to({}, { duration: 0.0001 }, n - 0.0001);

      return () => {
        trigger.current = null;
      };
    });

    /* Reduced motion: every project, stacked and still */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el, { height: "auto" });
      gsap.set(".op-main", { flex: "none" });
      gsap.set(".op-nav, .op-toast-wrap, .op-arrows", { display: "none" });
      gsap.utils.toArray(".op-scene").forEach((s, h) => {
        const t = THEMES[h % 3];
        gsap.set(s, { position: "relative", height: "30rem", ...themeVars(t), backgroundColor: t.bg, color: t.fg });
      });
    });

    return () => mm.revert();
  }, [n]);

  return (
    <section
      ref={root}
      aria-labelledby="op-heading"
      className={`${display.variable} ${body.variable} relative flex h-[100svh] flex-col overflow-hidden bg-[var(--op-bg)] font-[family-name:var(--op-body)] text-[var(--op-fg)]`}
      style={themeVars(THEMES[0])}
    >
      {/* Header */}
      <header className="relative z-30 container mx-auto flex items-start justify-between gap-6 px-6 pt-6 md:pt-10">
        <div>
          <h2
            id="op-heading"
            aria-label="Our Portfolio"
            className="font-[family-name:var(--op-display)] text-4xl font-semibold leading-none tracking-tight md:text-7xl"
          >
            {"Our Portfolio".split("").map((c, i) => (
              <span key={i} aria-hidden="true" className="op-letter inline-block">
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </h2>
          <p className="mt-2 text-sm md:mt-4 md:text-lg">Explore our successful projects and client transformations</p>
        </div>

        <div className="op-arrows flex shrink-0 gap-2 pt-1">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => goTo(activeRef.current + d)}
              aria-label={d < 0 ? "Previous project" : "Next project"}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-current transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current md:h-12 md:w-12"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={d < 0 ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} />
              </svg>
            </button>
          ))}
        </div>
      </header>

      {/* Stage */}
      <div className="op-main relative min-h-0 flex-1">
        {/* live popup */}
        <div className="pointer-events-none absolute inset-x-0 top-1 z-20 md:top-3">
          <div className="container mx-auto flex justify-end px-6">
            <div className="op-toast-wrap relative">
              <div className="op-toast invisible flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#0B2748] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.35)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#00AEEF] opacity-70 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00AEEF]" />
                </span>
                <div>
                  <div className="op-toast-title text-xs opacity-70" />
                  <div className="op-toast-status text-base font-semibold" />
                </div>
                <svg viewBox="0 0 20 20" className="op-toast-check h-5 w-5 opacity-0" fill="none" stroke="#00AEEF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10.5 8.2 14.5 16 6" />
                </svg>
              </div>
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="op-spark absolute right-8 top-1/2 h-2 w-2 rounded-full bg-[#00AEEF] opacity-0" aria-hidden="true" />
              ))}
            </div>
          </div>
        </div>

        {PROJECTS.map((p, i) => {
          const Art = ARTS[i % 3];
          return (
            <article key={p.title} className="op-scene absolute inset-0" aria-label={`${p.title}: ${p.subtitle}`}>
              {/* giant ghost title */}
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
                <span
                  className="op-big select-none whitespace-nowrap font-[family-name:var(--op-display)] text-[22vw] font-semibold leading-none opacity-[0.22] md:text-[16vw]"
                  style={{ color: "transparent", WebkitTextStroke: "2px var(--op-fg)" }}
                >
                  {p.title}
                </span>
              </div>

              {/* living artwork */}
              <div className="absolute inset-x-0 bottom-28 top-0 md:bottom-36">
                <div className="container mx-auto flex h-full justify-end px-6">
                  <div className="op-art h-full w-full md:w-3/5">
                    <Art />
                  </div>
                </div>
              </div>

              {/* project info */}
              <div className="absolute inset-x-0 bottom-0">
                <div className="container mx-auto px-6 pb-3 md:pb-4">
                  <p className="text-base font-medium opacity-80 md:text-xl">{p.title}</p>
                  <h3 className="mt-1 font-[family-name:var(--op-display)] text-3xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                    {p.subtitle}
                  </h3>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress */}
      <nav className="op-nav relative z-30 container mx-auto flex items-center justify-between px-6 pb-5 pt-2 md:pb-8" aria-label="Projects">
        <div className="flex items-center gap-2">
          {PROJECTS.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${p.title}`}
              className="op-dot h-2.5 w-2.5 rounded-full bg-[var(--op-fg)] opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            />
          ))}
        </div>
        <span className="op-counter text-sm font-medium tabular-nums">1 / {n}</span>
      </nav>
    </section>
  );
}