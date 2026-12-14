"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { serviceRoutes } from "../layout/navigation";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--sv-display" });
const body = Inter({ subsets: ["latin"], variable: "--sv-body" });

const SERVICES = [
  {
    title: "Data Consultancy", href: serviceRoutes.analytics + "#data-challenges",
    image: "/image/services/data-consultancy.webp",
    text: "Designing data governance models and solution architectures that protect and expand your organizational information value.",
  },
  {
    title: "Data Analytics", href: serviceRoutes.analytics,
    image: "/image/services/data-analytics.webp",
    text: "Structuring and analyzing multi-source datasets to deliver clear, visual insights that support evidence-based decisions.",
  },
  {
    title: "BI & Visualization", href: serviceRoutes.intelligence,
    image: "/image/services/bi-visualization.webp",
    text: "Implementing interactive Power BI dashboards with incremental ETL pipelines for real-time executive monitoring and reporting.",
  },
  {
    title: "Big Data Engineering", href: serviceRoutes["big-data"],
    image: "/image/services/big-data-engineering.webp",
    text: "Building scalable enterprise data environments using Cloudera and Databricks to manage high-volume, high-velocity datasets.",
  },
  {
    title: "ERP Implementation", href: serviceRoutes.erp,
    image: "/image/services/erp-implementation.webp",
    text: "Developing customized ERP systems aligned with your business logic, operational controls, and budget parameters.",
  },
  {
    title: "Advanced Data Science", href: serviceRoutes.analytics + "#capability-predictive",
    image: "/image/services/advanced-data-science.webp",
    text: "Applying Python-based machine learning models for predictive forecasting, workforce planning, and operational trend analysis.",
  },
];

/* ------------------------------------------------------------------ */
/* Line art. `.d` paths are drawn on scroll, `.a` accents pop in after. */
/* ------------------------------------------------------------------ */
const L = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const CYAN = "#00AEEF";

const ART = [
  // Data Consultancy: governance shield around a hierarchy
  () => (
    <g {...L}>
      <path className="d" d="M200 24 L300 58 V140 C300 200 255 240 200 266 C145 240 100 200 100 140 V58 Z" />
      <rect className="d" x="176" y="70" width="48" height="24" rx="6" />
      <path className="d" d="M200 94 V112 M148 112 H252 M148 112 V130 M200 112 V130 M252 112 V130" />
      {[126, 178, 230].map((x) => (
        <rect key={x} className="d" x={x} y="130" width="44" height="22" rx="5" />
      ))}
      <path className="d" d="M148 152 V174 M200 152 V174 M252 152 V174" />
      {[148, 200, 252].map((x) => (
        <circle key={x} className="a" cx={x} cy="182" r="7" fill={CYAN} stroke="none" />
      ))}
    </g>
  ),
  // Data Analytics: several sources merge into one chart
  () => (
    <g {...L}>
      {[60, 120, 180].map((y) => (
        <g key={y}>
          <rect className="d" x="40" y={y} width="60" height="36" rx="8" />
          <path className="d" d={`M100 ${y + 18} C130 ${y + 18} 130 150 160 150`} />
        </g>
      ))}
      <path className="d" d="M170 240 H350" />
      {[50, 90, 70].map((h, i) => (
        <rect key={i} className="d" x={185 + i * 40} y={240 - h} width="26" height={h} rx="4" />
      ))}
      <rect className="a" x="305" y="110" width="26" height="130" rx="4" fill={CYAN} stroke="none" />
    </g>
  ),
  // BI & Visualization: dashboard
  () => (
    <g {...L}>
      <rect className="d" x="40" y="40" width="320" height="220" rx="14" />
      <path className="d" d="M40 76 H360" />
      <circle className="a" cx="62" cy="58" r="4" fill={CYAN} stroke="none" />
      <circle className="a" cx="80" cy="58" r="4" fill={CYAN} stroke="none" />
      <rect className="d" x="58" y="94" width="90" height="56" rx="8" />
      <circle className="d" cx="103" cy="122" r="16" />
      <rect className="d" x="58" y="164" width="90" height="80" rx="8" />
      <path className="d" d="M72 236 V212 M92 236 V200 M112 236 V218 M132 236 V206" />
      <path className="d" d="M170 232 H342 M170 220 L210 180 L250 196 L290 140 L340 114" />
      <circle className="a" cx="340" cy="114" r="7" fill={CYAN} stroke="none" />
    </g>
  ),
  // Big Data Engineering: layered platform with data streams
  () => (
    <g {...L}>
      <path className="d" d="M100 98 L200 63 L300 98 L200 133 Z" />
      <path className="d" d="M100 136 L200 171 L300 136 M100 174 L200 209 L300 174" />
      <path className="d" d="M100 98 V174 M300 98 V174 M200 133 V209" />
      <path className="d" d="M40 100 H84 M40 130 H84 M40 160 H84 M316 100 H360 M316 130 H360 M316 160 H360" />
      <circle className="a" cx="200" cy="98" r="7" fill={CYAN} stroke="none" />
      <circle className="a" cx="165" cy="86" r="5" fill={CYAN} stroke="none" />
      <circle className="a" cx="235" cy="86" r="5" fill={CYAN} stroke="none" />
    </g>
  ),
  // ERP Implementation: connected modules around a core
  () => (
    <g {...L}>
      {[
        [90, 50],
        [210, 50],
        [90, 150],
        [210, 150],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect className="d" x={x} y={y} width="100" height="80" rx="12" />
          <path className="d" d={`M${x + 16} ${y + 28} H${x + 66} M${x + 16} ${y + 48} H${x + 46}`} />
        </g>
      ))}
      <circle className="a" cx="200" cy="140" r="20" fill={CYAN} stroke="none" />
    </g>
  ),
  // Advanced Data Science: model fitted through data, forecast ahead
  () => (
    <g {...L}>
      <path className="d" d="M50 40 V250 H360" />
      <path className="d" d="M60 222 C130 212 200 172 280 92 S340 62 352 50" />
      {[
        [80, 200],
        [110, 218],
        [140, 188],
        [170, 190],
        [200, 148],
        [232, 144],
        [262, 108],
        [292, 98],
        [322, 70],
      ].map(([x, y]) => (
        <circle key={x} className="a" cx={x} cy={y} r="5" fill={CYAN} stroke="none" />
      ))}
    </g>
  ),
];

function Art({ i }) {
  const Shape = ART[i];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full text-white" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Shape />
    </svg>
  );
}

export default function OurServices() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const mm = gsap.matchMedia(el);

    // measure every drawable path and hide it
    const prep = (scope) =>
      scope.querySelectorAll(".d").forEach((p) => {
        const len = p.getTotalLength();
        p.dataset.len = len;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

    const draw = (scope, delay = 0) => {
      gsap.fromTo(
        scope.querySelectorAll(".d"),
        { strokeDashoffset: (k, t) => +t.dataset.len },
        { strokeDashoffset: 0, duration: 0.9, delay, stagger: 0.04, ease: "power2.out", overwrite: true }
      );
      gsap.fromTo(
        scope.querySelectorAll(".a"),
        { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" },
        { opacity: 1, scale: 1, duration: 0.5, delay: delay + 0.55, stagger: 0.07, ease: "back.out(2)", overwrite: true }
      );
    };

    /* Desktop: a sticky art panel changes with the service at the middle of the screen */
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const rows = gsap.utils.toArray(".sv-row");
      const arts = gsap.utils.toArray(".ill-desk");
      arts.forEach(prep);
      gsap.set(".ill-desk .a", { opacity: 0 });
      gsap.set(rows.slice(1), { opacity: 0.28 });
      gsap.set(".sv-rail-fill", { scaleY: 0, transformOrigin: "top center" });

      gsap.to(".sv-rail-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".sv-list", start: "top 60%", end: "bottom 60%", scrub: true },
      });

      let current = -1;
      const show = (i) => {
        if (i === current) return;
        const prev = current;
        current = i;
        if (prev > -1) gsap.to(arts[prev], { opacity: 0, duration: 0.35, overwrite: "auto" });
        gsap.to(arts[i], { opacity: 1, duration: 0.35, overwrite: "auto" });
        draw(arts[i], 0.1);
        rows.forEach((r, k) => gsap.to(r, { opacity: k === i ? 1 : 0.28, duration: 0.4, overwrite: "auto" }));
      };

      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && show(i),
        });
      });
    });

    /* Mobile / tablet: each service draws its own art when it scrolls in */
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".ill-mob").forEach((wrap) => {
        prep(wrap);
        gsap.set(wrap.querySelectorAll(".a"), { opacity: 0 });
        ScrollTrigger.create({
          trigger: wrap,
          start: "top 85%",
          once: true,
          onEnter: () => draw(wrap),
        });
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const el = root.current;
    const rows = [...el.querySelectorAll(".sv-row")];
    const backgrounds = [...el.querySelectorAll(".sv-background")];
    const content = el.querySelector(".sv-content");
    let frame;
    let current = -1;

    const updateBackground = () => {
      const sectionBounds = el.getBoundingClientRect();
      const contentBounds = content.getBoundingClientRect();
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const insets = {
        right: document.documentElement.clientWidth - contentBounds.right,
        left: desktop ? 0 : contentBounds.left,
        top: desktop ? contentBounds.top - sectionBounds.top : 0,
        bottom: sectionBounds.bottom - contentBounds.bottom,
      };
      Object.entries(insets).forEach(([edge, inset]) => {
        el.style.setProperty(`--sv-background-${edge}`, `${Math.max(0, inset)}px`);
      });
      const focus = window.innerHeight * 0.6;
      const next = rows.findIndex((row) => row.getBoundingClientRect().bottom > focus);
      const index = next === -1 ? rows.length - 1 : next;
      if (index === current) return;
      current = index;
      backgrounds.forEach((background, i) => { background.style.opacity = i === index ? "1" : "0"; });
      el.dataset.backgroundTopic = String(index);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateBackground);
    };

    updateBackground();
    // Measure preceding pinned sections before this section after a refresh.
    const sortTriggers = () => ScrollTrigger.sort();
    ScrollTrigger.addEventListener("refreshInit", sortTriggers);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
      ScrollTrigger.removeEventListener("refreshInit", sortTriggers);
      delete el.dataset.backgroundTopic;
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="sv-heading"
      className={`${display.variable} ${body.variable} bg-[#F4F6F9] py-16 font-[family-name:var(--sv-body)] text-[#0E2A4D] md:py-28`}
    >
      <div className="container mx-auto grid grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left: heading + art that follows the active service */}
        <div className="lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
          <h2
            id="sv-heading"
            className="font-[family-name:var(--sv-display)] text-4xl font-semibold leading-none tracking-tight text-[#17508F] md:text-6xl"
          >
            Our Services
          </h2>
          <p className="mt-4 max-w-sm text-base leading-7 md:text-lg">
            Connecting operational data with executive decision-making.
          </p>

          <div className="relative mt-8 hidden h-[44svh] min-h-[260px] overflow-hidden rounded-3xl bg-[#0F2F57] p-8 lg:block">
            {SERVICES.map((s, i) => (
              <div key={s.title} className={`ill-desk absolute inset-8 ${i === 0 ? "opacity-100" : "opacity-0"}`}>
                <Art i={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: the services */}
        <div className="sv-content relative isolate min-w-0 lg:col-span-7 lg:pl-10">
          <div
            className="pointer-events-none absolute z-[-1] top-[calc(-1*var(--sv-background-top,0px))] right-[calc(-1*var(--sv-background-right,0px))] bottom-[calc(-1*var(--sv-background-bottom,0px))] left-[calc(-1*var(--sv-background-left,0px))]"
            aria-hidden="true"
          >
            <div className="sticky top-0 h-svh max-h-full w-full overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(244,246,249,0.92),rgba(244,246,249,0.82)_55%,rgba(244,246,249,0.6))] after:content-['']">
              {SERVICES.map((service, i) => (
                <div key={service.title} className="sv-background absolute inset-0 transition-opacity duration-[350ms] ease-[ease] motion-reduce:transition-none" style={{ opacity: i === 0 ? 1 : 0 }}>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) calc(50vw + 100px), 100vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 top-0 hidden w-[2px] bg-[#0E2A4D]/10 lg:block">
            <div className="sv-rail-fill h-full w-full bg-[#17508F]" />
          </div>

          <div className="sv-list">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="sv-row flex flex-col justify-center py-8 lg:min-h-[58svh] lg:py-12">
                <h3 className="font-[family-name:var(--sv-display)] text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                  <Link href={s.href} className="rounded-sm transition-colors hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">{s.title}<span className="sr-only"> - explore service</span></Link>
                </h3>
                <p className="mt-4 max-w-[46ch] text-base leading-7 md:text-lg md:leading-8">{s.text}</p>

                <div className="ill-mob mt-6 h-56 rounded-2xl bg-[#0F2F57] p-5 sm:h-72 lg:hidden">
                  <Art i={i} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
