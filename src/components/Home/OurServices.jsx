"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { serviceRoutes } from "../layout/navigation";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--sz-display" });
const body = Inter({ subsets: ["latin"], variable: "--sz-body" });
const fonts = `${display.variable} ${body.variable} font-[family-name:var(--sz-body)]`;
const headingFont = "font-[family-name:var(--sz-display)]";

const SERVICES = [
  {
    title: "Data Consultancy", category: "Strategy", icon: "compass",
    summary: "A clear strategy for data, governance, and growth.",
    href: `${serviceRoutes.analytics}#data-challenges`, image: "/image/services/data-consultancy.webp",
    text: "Designing data governance models and solution architectures that protect and expand your organizational information value.",
    detail: "Bring clarity to your data landscape with governance models and solution architectures shaped around your industry, systems, and business priorities.",
    outcomes: ["Data governance and ownership models", "A practical architecture and delivery roadmap", "Alignment between information and business goals"],
  },
  {
    title: "Data Analytics", category: "Insights", icon: "chart",
    summary: "Turn scattered data into confident business decisions.",
    href: serviceRoutes.analytics, image: "/image/services/data-analytics.webp",
    text: "Structuring and analyzing multi-source datasets to deliver clear, visual insights that support evidence-based decisions.",
    detail: "Turn information from across your organization into analysis your team can understand, question, and act on. Connect the sources, structure the data, and bring the important signals forward.",
    outcomes: ["Analysis across multiple data sources", "Clear, actionable business insights", "A stronger foundation for evidence-based decisions"],
  },
  {
    title: "BI & Visualization", category: "Insights", icon: "dashboard",
    summary: "Your business performance. A clearer picture.",
    href: serviceRoutes.intelligence, image: "/image/services/bi-visualization.webp",
    text: "Implementing interactive Power BI dashboards with incremental ETL pipelines for real-time executive monitoring and reporting.",
    detail: "Make business performance easier to see with interactive Power BI dashboards and incremental ETL pipelines that connect operational activity with executive reporting.",
    outcomes: ["Interactive Power BI dashboards", "Incremental ETL and reporting pipelines", "Executive monitoring and performance visibility"],
  },
  {
    title: "Big Data Engineering", category: "Platforms", icon: "layers",
    summary: "Reliable foundations for your most demanding workloads.",
    href: serviceRoutes["big-data"], image: "/image/services/big-data-engineering.webp",
    text: "Building scalable enterprise data environments using Cloudera and Databricks to manage high-volume, high-velocity datasets.",
    detail: "Build the infrastructure behind reliable analytics. We use platforms such as Cloudera and Databricks to shape enterprise data environments around demanding volumes and workloads.",
    outcomes: ["Scalable enterprise data architectures", "Cloudera and Databricks environments", "Pipelines for high-volume, high-velocity datasets"],
  },
  {
    title: "ERP Implementation", category: "Platforms", icon: "modules",
    summary: "Connect your teams, processes, and everyday operations.",
    href: serviceRoutes.erp, image: "/image/services/erp-implementation.webp",
    text: "Developing customized ERP systems aligned with your business logic, operational controls, and budget parameters.",
    detail: "Connect the way your business works with an ERP system designed around its processes. Align implementation with your operational controls, business logic, and budget.",
    outcomes: ["ERP configuration around your business processes", "Connected operational workflows", "Implementation aligned with controls and budget"],
  },
  {
    title: "Advanced Data Science", category: "Insights", icon: "spark",
    summary: "Find the patterns. Forecast your next opportunity.",
    href: `${serviceRoutes.analytics}#capability-predictive`, image: "/image/services/advanced-data-science.webp",
    text: "Applying Python-based machine learning models for predictive forecasting, workforce planning, and operational trend analysis.",
    detail: "Move from looking back to planning ahead. Apply Python-based machine learning to forecasting, workforce planning, and the operational patterns that shape your next decision.",
    outcomes: ["Predictive forecasting models", "Workforce planning and operational analysis", "Python-based machine learning workflows"],
  },
];

const REASONS = [
  { title: "Industry Expertise", icon: "compass", text: "Years of experience delivering enterprise-grade solutions.", detail: "We connect enterprise data strategy with practical delivery, shaping an approach around your industry, existing systems, and business goals." },
  { title: "Dedicated Team", icon: "team", text: "Certified professionals committed to your success.", detail: "Work with specialists who stay aligned with your team through planning, implementation, and handover, with clear communication at every step." },
  { title: "Proven Results", icon: "chart", text: "Track record of delivering measurable outcomes.", detail: "Start with clear business objectives, then connect data engineering and analysis to outcomes your team can review and act on." },
  { title: "Data Security", icon: "shield", text: "Enterprise-level security protocols.", detail: "Make security part of the architecture, from data access and governance to the workflows that move information across your organization." },
  { title: "24/7 Support", icon: "support", text: "Round-the-clock technical support.", detail: "Keep essential data workflows moving with technical support and clear communication when your team needs help." },
  { title: "Scalable Solutions", icon: "layers", text: "Future-proof systems that grow with your business.", detail: "Start with the capabilities you need today and expand your data architecture as users, workloads, and business priorities grow." },
];

const FILTERS = ["All services", "Strategy", "Insights", "Platforms"];

function Icon({ name, className = "size-6" }) {
  const paths = {
    compass: <><circle cx="12" cy="12" r="8.5" /><path data-sz-needle className="origin-center [transform-box:fill-box]" d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" /></>,
    chart: <><path d="M4 4v16h16" /><path data-sz-draw d="m8 15 4-5 4 2 4-7m-4 0h4v4" /></>,
    dashboard: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M9 9v11" /><path data-sz-draw d="m13 16 2-3 3 2" /></>,
    layers: <><path data-sz-layer d="m12 3 10 5-10 5L2 8l10-5Z" /><path data-sz-layer d="m2 12 10 5 10-5" /><path d="m2 16 10 5 10-5" /></>,
    modules: <>{[[3, 3], [14, 3], [3, 14], [14, 14]].map(([x, y]) => <rect key={`${x}-${y}`} data-sz-module className="origin-center [transform-box:fill-box]" x={x} y={y} width="7" height="7" rx="2" />)}</>,
    spark: <><path data-sz-spark className="origin-center [transform-box:fill-box]" d="m12 3 2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8L12 3Z" /><path d="M20 2v4m-2-2h4" /></>,
    team: <><circle data-sz-person cx="12" cy="8" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2M18 5a3 3 0 0 1 0 6m3 9v-2a5 5 0 0 0-3-4M6 5a3 3 0 0 0 0 6m-3 9v-2a5 5 0 0 1 3-4" /></>,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path data-sz-draw d="m8 12 3 3 5-6" /></>,
    support: <><path data-sz-draw d="M4 13v-2a8 8 0 0 1 16 0v2M20 17v1a3 3 0 0 1-3 3h-3" /><rect x="2" y="11" width="5" height="7" rx="2" /><rect x="17" y="11" width="5" height="7" rx="2" /></>,
  };
  return <svg aria-hidden="true" data-sz-icon className={`${className} overflow-visible`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Arrow({ className = "size-4" }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function MotionBorder({ dark = false }) {
  return <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden ${dark ? "text-[#80e5f5]/60" : "text-[#00a2d3]/50"}`}><rect data-sz-trace x="0" y="0" width="100%" height="100%" rx={dark ? 24 : 16} fill="none" stroke="currentColor" strokeWidth="1.5" pathLength="100" strokeDasharray="8 92" /></svg>;
}

function MotionToggle({ paused, onToggle }) {
  return <span className="shrink-0"><button type="button" data-sz-motion-toggle onClick={onToggle} aria-pressed={paused} aria-label={paused ? "Resume ambient animations" : "Pause ambient animations"} className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-2 text-[9px] text-[#abd5e4] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ddff1] motion-reduce:hidden"><svg aria-hidden="true" className="size-2.5" viewBox="0 0 24 24" fill="currentColor">{paused ? <path d="m8 5 12 7-12 7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>{paused ? "Resume motion" : "Pause motion"}</button><span className="hidden text-[9px] text-[#abd5e4] motion-reduce:inline">Motion off</span></span>;
}

// Ambient motion uses elapsed time, with no scroll handlers or scroll triggers.
function useAmbientMotion(ref, paused, version = "initial") {
  const running = useRef([]);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    running.current.forEach(animation => {
      if (paused || document.hidden) animation.pause();
      else animation.play();
    });
  }, [paused]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function cancel() { running.current.forEach(animation => animation.cancel()); running.current = []; }
    function sync() {
      running.current.forEach(animation => {
        if (pausedRef.current || document.hidden) animation.pause();
        else animation.play();
      });
    }
    function setup() {
      cancel();
      if (media.matches) return;
      const root = ref.current;
      function loop(node, frames, duration, delay = 0) {
        running.current.push(node.animate(frames, { duration, delay, iterations: Infinity, easing: "ease-in-out" }));
      }
      root.querySelectorAll("[data-sz-icon]").forEach((icon, index) => {
        loop(icon, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], 3200 + index * 170, -index * 420);
      });
      root.querySelectorAll("[data-sz-needle]").forEach(node => {
        loop(node, [{ transform: "rotate(-24deg)" }, { transform: "rotate(30deg)" }, { transform: "rotate(-24deg)" }], 4200);
      });
      root.querySelectorAll("[data-sz-draw]").forEach((node, index) => {
        const length = node.getTotalLength();
        loop(node, [
          { strokeDasharray: `${length}`, strokeDashoffset: length, opacity: 0.4 },
          { strokeDasharray: `${length}`, strokeDashoffset: 0, opacity: 1, offset: 0.45 },
          { strokeDasharray: `${length}`, strokeDashoffset: 0, opacity: 1, offset: 0.85 },
          { strokeDasharray: `${length}`, strokeDashoffset: length, opacity: 0.4 },
        ], 4200, -index * 700);
      });
      root.querySelectorAll("[data-sz-layer]").forEach((node, index) => {
        loop(node, [{ transform: "translateY(0)" }, { transform: `translateY(-${index % 2 ? 1 : 2}px)` }, { transform: "translateY(0)" }], 2600, -index * 300);
      });
      root.querySelectorAll("[data-sz-module]").forEach((node, index) => {
        loop(node, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.75)", opacity: 0.5 }, { transform: "scale(1)", opacity: 1 }], 2400, -index * 350);
      });
      root.querySelectorAll("[data-sz-spark], [data-sz-person]").forEach(node => {
        loop(node, [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], 2600);
      });
      root.querySelectorAll("[data-sz-trace]").forEach((node, index) => {
        running.current.push(node.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -100 }], { duration: 5200 + index * 200, delay: -index * 800, iterations: Infinity, easing: "linear" }));
      });
      root.querySelectorAll("[data-sz-glow]").forEach(node => {
        loop(node, [{ transform: "translate(0,0) scale(1)", opacity: 0.6 }, { transform: "translate(-30px,24px) scale(1.2)", opacity: 1 }, { transform: "translate(0,0) scale(1)", opacity: 0.6 }], 8000);
      });
      sync();
    }
    setup();
    media.addEventListener("change", setup);
    document.addEventListener("visibilitychange", sync);
    return () => { cancel(); media.removeEventListener("change", setup); document.removeEventListener("visibilitychange", sync); };
  }, [ref, version]);
}

// Finite entrance animations run on mount or filtering, independently of scrolling.
function useEntryAnimation(ref, version = "initial") {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const animations = [...ref.current.querySelectorAll("[data-sz-enter]")].map((node, index) => node.animate(
      [{ opacity: 0, transform: "translateY(14px) scale(.975)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
      { duration: 440, delay: index * 40, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
    ));
    const cancel = () => animations.forEach(animation => animation.cancel());
    media.addEventListener("change", cancel);
    return () => { cancel(); media.removeEventListener("change", cancel); };
  }, [ref, version]);
}

function DetailsDialog({ item, onClose }) {
  const ref = useRef(null);
  const id = useId();
  const closing = useRef(false);
  const exitAnimation = useRef(null);

  function requestClose() {
    if (closing.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onClose(); return; }
    closing.current = true;
    const panel = ref.current.querySelector("[data-sz-popup]");
    exitAnimation.current = panel.animate([
      { opacity: 1, transform: "translateY(0) scale(1)" },
      { opacity: 0, transform: "translateY(10px) scale(.97)" },
    ], { duration: 160, easing: "ease-in", fill: "forwards" });
    exitAnimation.current.finished.then(onClose).catch(() => {});
  }

  function keepFocusInDialog(event) {
    if (event.key !== "Tab") return;
    const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), a[href]')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  useEffect(() => {
    if (!item) return;
    closing.current = false;
    const dialog = ref.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = [];
    if (!media.matches) {
      animations.push(dialog.querySelector("[data-sz-popup]").animate(
      [
        { opacity: 0, transform: "translateY(18px) scale(.96)", offset: 0 },
        { opacity: 1, transform: "translateY(-2px) scale(1.005)", offset: 0.75 },
        { opacity: 1, transform: "translateY(0) scale(1)", offset: 1 },
      ],
      { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" },
      ));
      dialog.querySelectorAll("[data-sz-popup-enter]").forEach((node, index) => {
        animations.push(node.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 380, delay: 90 + index * 55, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
      });
    }
    const cancelAnimation = () => animations.forEach(animation => animation.cancel());
    media.addEventListener("change", cancelAnimation);
    return () => {
      cancelAnimation();
      exitAnimation.current?.cancel();
      media.removeEventListener("change", cancelAnimation);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [item]);

  return (
    <dialog ref={ref} aria-labelledby={`${id}-heading`} aria-describedby={`${id}-description`} onKeyDown={keepFocusInDialog} onCancel={event => { event.preventDefault(); requestClose(); }} onClick={event => { if (event.target === event.currentTarget) requestClose(); }} className={`${fonts} m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-visible border-0 bg-transparent p-0 text-[#12334e] backdrop:bg-[#061c2e]/65 backdrop:backdrop-blur-sm focus-visible:outline-none`}>
      {item && (
        <div data-sz-popup className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-[1.5rem] bg-white shadow-2xl sm:rounded-[2rem]">
          <div className="relative isolate flex min-h-36 items-end overflow-hidden bg-[#102f46] p-6 sm:min-h-44 sm:p-8">
            {item.image && <Image src={item.image} alt="" fill sizes="(max-width: 639px) 100vw, 672px" className="-z-10 object-cover opacity-35" />}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-[#102f46] via-[#102f46]/20 to-transparent" />
            <div className="flex items-center gap-3 text-white"><span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10"><Icon name={item.icon} /></span><span className="text-[11px] font-semibold tracking-[0.15em]">{item.category ? `${item.category.toUpperCase()} / OUR SERVICES` : "THE ZYLO DIFFERENCE"}</span></div>
            <button type="button" onClick={requestClose} aria-label="Close details" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#102f46]/70 text-white transition-colors hover:bg-white hover:text-[#12334e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:top-4 sm:right-4"><svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>
          </div>
          <div className="p-6 sm:p-8">
            <h2 data-sz-popup-enter id={`${id}-heading`} className={`${headingFont} text-3xl leading-tight font-medium tracking-[-0.04em] [overflow-wrap:anywhere] sm:text-4xl`}>{item.title}</h2>
            <p data-sz-popup-enter id={`${id}-description`} className="mt-4 text-sm leading-7 text-[#617b8d]">{item.detail}</p>
            {item.outcomes ? <div className="mt-6 rounded-2xl border border-[#e2edf3] bg-[#f5f9fc] p-4 sm:p-5"><p className="mb-3 text-[10px] font-semibold tracking-[0.12em] text-[#53788d]">WHAT WE HELP YOU BUILD</p><ul className="space-y-3">{item.outcomes.map(outcome => <li data-sz-popup-enter key={outcome} className="flex items-start gap-2.5 text-sm leading-6 text-[#335a72]"><svg aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#008dbb]" viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg><span>{outcome}</span></li>)}</ul></div> : <p className="mt-5 border-l-2 border-[#00a6dc] pl-4 text-sm font-medium leading-7 text-[#305c75]">{item.text}</p>}
            <Link href={item.href || "/contact#contact-form"} onClick={onClose} className="mt-7 inline-flex min-h-12 w-full items-center justify-between gap-4 rounded-xl bg-[#008fbe] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#08799f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008fbe] motion-reduce:transition-none sm:w-auto sm:min-w-56"><span>{item.href ? "Explore this service" : "Talk to our team"}</span><Arrow /></Link>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Benefits({ onSelect, headingAs = "h3", paused, onToggleMotion, suspended }) {
  const ref = useRef(null);
  const id = useId();
  const Heading = headingAs;
  useEntryAnimation(ref);
  useAmbientMotion(ref, paused || suspended);

  return (
    <div ref={ref} id="why-zylo" aria-labelledby={`${id}-heading`} className="@container relative isolate h-full overflow-hidden rounded-3xl border border-[#1f5069] bg-[#102f46] p-5 text-white sm:p-6">
      <div aria-hidden="true" data-sz-glow className="pointer-events-none absolute -top-28 -right-24 -z-10 size-80 rounded-full bg-[#02b5dc]/20 blur-3xl" />
      <MotionBorder dark />
      <div className="grid h-full min-w-0 gap-5 @xl:grid-cols-[0.9fr_1.1fr] @xl:items-center @xl:gap-8">
        <div data-sz-enter className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-2"><p className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.16em] text-[#87cbdf]"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#67d9ed]" /> THE ZYLO DIFFERENCE</p><MotionToggle paused={paused} onToggle={onToggleMotion} /></div>
          <Heading id={`${id}-heading`} className={`${headingFont} text-[1.75rem] leading-[1.12] font-medium tracking-[-0.045em]`}>Good data.<br /><span className="text-[#7ce0ef]">Great partnership.</span></Heading>
          <p className="mt-3 max-w-[40ch] text-xs leading-6 text-[#b3cbd8]">Expert people. Secure platforms. Support that stays with you, from your first question to your next breakthrough.</p>
          <Link href="/contact#contact-form" className="group mt-3 inline-flex min-h-11 items-center gap-3 rounded-md text-xs font-semibold text-[#9ee8f4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ee8f4]">Meet your next data partner <Arrow className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:translate-x-0 motion-reduce:transition-none" /></Link>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-2">
          {REASONS.map(reason => (
            <button key={reason.title} type="button" data-sz-enter data-benefit-button aria-label={`Learn about ${reason.title}`} aria-haspopup="dialog" onClick={() => onSelect(reason)} className="group relative flex min-h-14 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl border border-[#41667c]/50 bg-white/[0.035] px-3 py-2.5 text-left transition-[translate,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#74c9df]/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ddff1] motion-reduce:translate-y-0 motion-reduce:transition-none">
              <span className="shrink-0 text-[#7ccfe3] transition-[rotate,scale,color] duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-white motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:transition-none"><Icon name={reason.icon} className="size-4" /></span>
              <span className="min-w-0 flex-1 text-[11px] leading-[1.45] font-medium text-[#e5f2f9]">{reason.title}</span>
              <span aria-hidden="true" className="shrink-0 text-sm text-[#6c9db4] transition-[rotate,color] duration-300 group-hover:rotate-90 group-hover:text-white motion-reduce:rotate-0 motion-reduce:transition-none">+</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// The about page reuses the partner benefits from this same merged file.
export function WhyZylo() {
  const [activeItem, setActiveItem] = useState(null);
  const [paused, setPaused] = useState(false);
  return <section aria-label="Why Zylo" className={`${fonts} bg-[#f7fafc] py-10 sm:py-12`}><div className="container mx-auto px-4 sm:px-6 lg:px-8"><Benefits onSelect={setActiveItem} headingAs="h2" paused={paused} onToggleMotion={() => setPaused(value => !value)} suspended={!!activeItem} /></div><DetailsDialog item={activeItem} onClose={() => setActiveItem(null)} /></section>;
}

export default function OurServices() {
  const [filter, setFilter] = useState("All services");
  const [activeItem, setActiveItem] = useState(null);
  const [paused, setPaused] = useState(false);
  const intro = useRef(null);
  const grid = useRef(null);
  const headingId = useId();
  const services = SERVICES.filter(service => filter === "All services" || service.category === filter);
  useEntryAnimation(intro);
  useEntryAnimation(grid, filter);
  useAmbientMotion(grid, paused || !!activeItem, filter);

  return (
    <section id="our-services" aria-labelledby={headingId} className={`${fonts} relative isolate overflow-hidden bg-[#f7fafc] py-10 text-[#12334e] sm:py-12 lg:py-16`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-white to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={intro} className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:mb-7 lg:flex-row lg:items-end lg:gap-10">
          <div className="min-w-0">
            <p data-sz-enter className="mb-3 flex items-center gap-2 text-[9px] font-semibold tracking-[0.16em] text-[#527b91]"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#009bcf]" /> OUR SERVICES + WHY ZYLO</p>
            <h2 data-sz-enter id={headingId} className={`${headingFont} text-[clamp(1.875rem,3.5vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.05em]`}>The right expertise.<br /><span className="text-[#008ebf]">The right partner.</span></h2>
          </div>
          <p data-sz-enter className="max-w-[35ch] text-[13px] leading-6 text-[#607d90] lg:pb-1">One partner for your data, intelligence, and enterprise platforms. Built around where you want to go.</p>
        </div>

        <div className="grid min-w-0 items-stretch gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-6">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="hidden text-[10px] font-semibold tracking-[0.06em] text-[#658297] xl:block">FIND YOUR FOCUS</p>
              <div role="group" aria-label="Filter services" className="flex flex-wrap gap-1">
                {FILTERS.map(category => <button key={category} type="button" aria-pressed={category === filter} onClick={() => setFilter(category)} className={`min-h-11 cursor-pointer rounded-full px-3 py-2 text-[10px] font-medium transition-[background-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008ebf] motion-reduce:transition-none ${filter === category ? "bg-[#123b55] text-white shadow-[0_3px_9px_#163b5515]" : "text-[#56788e] hover:bg-[#e7f1f7] hover:text-[#174c69]"}`}>{category}</button>)}
              </div>
              <p role="status" className="sr-only">Showing {services.length} {services.length === 1 ? "service" : "services"}{filter !== "All services" ? ` in ${filter}` : ""}.</p>
            </div>

            <div ref={grid} className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {services.map(service => (
                <article key={service.title} data-sz-enter data-service-card className="group relative isolate min-w-0 overflow-hidden rounded-2xl border border-[#dce8ef] bg-white transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#9dcfe3] hover:shadow-[0_12px_28px_-16px_#12638f60] focus-within:border-[#99cde2] motion-reduce:translate-y-0 motion-reduce:transition-none">
                  <MotionBorder />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#edf9ff] via-white to-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-[#7ed8f1]/15 to-transparent opacity-0 transition-[translate,opacity] duration-700 group-hover:translate-x-[450%] group-hover:opacity-100 motion-reduce:hidden" />
                  <div className="flex min-h-28 items-start gap-3 p-4">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-[#d9edf6] bg-[#edf7fc] text-[#078db9] transition-[rotate,scale,background-color,color,box-shadow] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[#0098c9] group-hover:text-white group-hover:shadow-[0_5px_12px_#008ebf20] motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:transition-none"><Icon name={service.icon} className="size-[19px]" /></span>
                    <div className="min-w-0 flex-1">
                      <span className="mb-1 block text-[8px] font-semibold tracking-[0.12em] text-[#7893a4]">{service.category.toUpperCase()}</span>
                      <h3 className={`${headingFont} text-[17px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#254e66] transition-colors duration-300 group-hover:text-[#0086b4] motion-reduce:transition-none`}><button type="button" aria-haspopup="dialog" aria-label={`Learn about ${service.title}`} onClick={() => setActiveItem(service)} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008ebf]">{service.title}</button></h3>
                      <p className="mt-1.5 text-[11px] leading-5 text-[#607e91]">{service.summary}</p>
                    </div>
                    <span className="mt-0.5 shrink-0 text-[#9bb7c7] transition-[rotate,color] duration-300 group-hover:-rotate-45 group-hover:text-[#008ebf] motion-reduce:rotate-0 motion-reduce:transition-none"><Arrow className="size-3.5" /></span>
                  </div>
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-[#0097c8] to-[#8ce8f3] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
                </article>
              ))}
            </div>
          </div>
          <Benefits onSelect={setActiveItem} paused={paused} onToggleMotion={() => setPaused(value => !value)} suspended={!!activeItem} />
        </div>
      </div>
      <DetailsDialog item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
