"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Icon } from "./VisualUI";
import styles from "./DecisionMap.module.css";

const views = [
  { key: "performance", label: "Performance", title: "Business momentum", comparison: "Channel comparison", mix: "Activity mix", path: "M20 132C54 132 65 91 100 101S164 125 196 78S253 92 290 56S351 78 393 38S433 48 460 24", end: [460, 24], bars: [32, 53, 44, 73, 62, 91], segments: [{ label: "Sales", value: 48 }, { label: "Services", value: 32 }, { label: "Other", value: 20 }] },
  { key: "operations", label: "Operations", title: "Operational patterns", comparison: "Team comparison", mix: "Workload mix", path: "M20 122C51 114 69 132 100 104S159 61 196 81S255 116 290 73S352 35 393 56S431 40 460 36", end: [460, 36], bars: [62, 39, 76, 54, 88, 70], segments: [{ label: "Delivery", value: 40 }, { label: "Support", value: 36 }, { label: "Other", value: 24 }] },
  { key: "finance", label: "Finance", title: "Financial perspective", comparison: "Period comparison", mix: "Category mix", path: "M20 142C50 144 69 120 100 126S158 94 196 103S253 50 290 66S351 25 393 43S434 21 460 18", end: [460, 18], bars: [26, 45, 38, 65, 77, 96], segments: [{ label: "Core", value: 55 }, { label: "Growth", value: 28 }, { label: "Other", value: 17 }] },
];
const colors = ["#0284c7", "#14b8a6", "#fbbf24"];

export default function DecisionMap({ paused = false }) {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const tabs = useRef([]);
  const pausedRef = useRef(paused);
  const synchronize = useRef(null);
  const gradient = useId();
  const view = views[active];

  useEffect(() => { pausedRef.current = paused; synchronize.current?.(); }, [paused]);

  useLayoutEffect(() => {
    const element = root.current;
    const media = gsap.matchMedia();
    media.add({ all: "all", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const line = element.querySelector("[data-dv-preview-line]");
      const marker = element.querySelector("[data-dv-preview-marker]");
      const guide = element.querySelector("[data-dv-preview-guide]");
      const rings = [...element.querySelectorAll("[data-dv-preview-ring]")];
      const reset = () => {
        marker.setAttribute("cx", view.end[0]); marker.setAttribute("cy", view.end[1]);
        guide.setAttribute("x1", view.end[0]); guide.setAttribute("x2", view.end[0]);
        rings.forEach((ring, index) => ring.setAttribute("stroke-dasharray", `${view.segments[index].value} ${100 - view.segments[index].value}`));
      };
      reset();
      element.dataset.previewMotion = conditions.reduced ? "reduced" : "animated";
      if (conditions.reduced) return;

      const sweep = { progress: 0 };
      const ringDraw = { progress: 0 };
      const length = line.getTotalLength();
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.2 });
      timeline.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.25, ease: "power2.inOut" }, 0)
        .fromTo(element.querySelector("[data-dv-preview-area]"), { opacity: 0 }, { opacity: 1, duration: .9 }, .2)
        .fromTo(element.querySelectorAll("[data-dv-preview-bar]"), { scaleY: .15, opacity: .4, transformOrigin: "50% 100%" }, { scaleY: 1, opacity: 1, duration: .75, stagger: .08, ease: "power3.out" }, .55)
        .fromTo(ringDraw, { progress: 0 }, { progress: 1, duration: .9, ease: "power2.out", onUpdate: () => rings.forEach((ring, index) => { const value = view.segments[index].value * ringDraw.progress; ring.setAttribute("stroke-dasharray", `${value} ${100 - value}`); }) }, .9)
        .fromTo(marker, { opacity: 0 }, { opacity: 1, duration: .2 }, 1.2)
        .fromTo(guide, { opacity: 0 }, { opacity: .45, duration: .2 }, 1.2)
        .fromTo(sweep, { progress: 0 }, { progress: 1, duration: 2.8, ease: "none", onUpdate: () => { const point = line.getPointAtLength(length * sweep.progress); marker.setAttribute("cx", point.x); marker.setAttribute("cy", point.y); guide.setAttribute("x1", point.x); guide.setAttribute("x2", point.x); } }, 1.2)
        .to(guide, { opacity: 0, duration: .4 }, 4.1);

      // A view selected while paused should display its completed charts.
      if (pausedRef.current) timeline.progress(1).pause();

      let visible = false;
      const sync = () => timeline.paused(pausedRef.current || document.hidden || !visible);
      synchronize.current = sync;
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .1 });
      observer.observe(element);
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); synchronize.current = null; reset(); };
    }, element);
    return () => media.revert();
  }, [view]);

  const onTabKeyDown = event => {
    let next;
    if (event.key === "ArrowRight") next = (active + 1) % views.length;
    if (event.key === "ArrowLeft") next = (active + views.length - 1) % views.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = views.length - 1;
    if (next === undefined) return;
    event.preventDefault(); setActive(next); tabs.current[next]?.focus();
  };

  return <figure ref={root} data-dv-map data-dv-dashboard className={styles.dashboard} aria-label="Interactive reporting preview">
    <div className={styles.topbar}><div className={styles.identity}><span className={styles.brandMark}><Icon name="bars" className="size-4" /></span><div><span className={styles.eyebrow}>Connected reporting</span><p className={styles.brandTitle}>Business overview</p></div></div><span className={styles.platform}>Power BI</span></div>
    <div className={styles.content}>
      <div className={styles.heading}><h3>Clarity, in one view.</h3><span>Explore a perspective</span></div>
      <div role="tablist" aria-label="Dashboard preview views" onKeyDown={onTabKeyDown} className={styles.tabs}>{views.map((item, index) => <button ref={node => { tabs.current[index] = node; }} key={item.key} id={`preview-tab-${item.key}`} type="button" role="tab" aria-selected={active === index} aria-controls="reporting-preview-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} className={styles.tab}>{item.label}</button>)}</div>
      <div id="reporting-preview-panel" role="tabpanel" aria-labelledby={`preview-tab-${view.key}`} tabIndex={0} className={styles.panel}>
        <div className={styles.trendCard}><div className={styles.chartHeading}><h4>{view.title}</h4><span className={styles.legend}><i />Trend overview</span></div>
          <svg viewBox="0 0 480 185" preserveAspectRatio="none" fill="none" className={styles.trendChart} aria-hidden="true">
            <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38bdf8" stopOpacity=".28" /><stop offset="100%" stopColor="#38bdf8" stopOpacity="0" /></linearGradient></defs>
            {[40,80,120,160].map(y => <path key={y} d={`M20 ${y}H460`} stroke="#dce8ef" strokeDasharray="3 5" />)}
            <path data-dv-preview-area d={`${view.path}L460 160H20Z`} fill={`url(#${gradient})`} />
            <line data-dv-preview-guide x1={view.end[0]} x2={view.end[0]} y1="18" y2="160" stroke="#0284c7" strokeDasharray="3 5" opacity="0" />
            <path data-dv-preview-line d={view.path} pathLength="1" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="0" />
            <circle data-dv-preview-marker cx={view.end[0]} cy={view.end[1]} r="5" fill="#0284c7" stroke="white" strokeWidth="3" />
            <text x="20" y="179" fill="#64748b" fontSize="9">Earlier</text><text x="460" y="179" textAnchor="end" fill="#64748b" fontSize="9">Current</text>
          </svg>
        </div>
        <div className={styles.bottomGrid}>
          <div className={styles.miniCard}><div className={styles.chartHeading}><h4>{view.comparison}</h4><Icon name="bars" className="size-3.5 text-slate-400" /></div><svg viewBox="0 0 220 115" fill="none" className={styles.barChart} aria-hidden="true"><path d="M10 100H210M10 54H210" stroke="#e8eff4" strokeDasharray="3 4" />{view.bars.map((height,index) => <rect data-dv-preview-bar key={index} x={16+index*33} y={100-height} width="20" height={height} rx="4" fill={index === 5 ? "#0284c7" : index === 3 ? "#14b8a6" : "#bae6fd"} />)}</svg></div>
          <div className={styles.miniCard}><div className={styles.chartHeading}><h4>{view.mix}</h4><Icon name="layers" className="size-3.5 text-slate-400" /></div><div className={styles.ringContent}><svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="34" stroke="#edf3f7" strokeWidth="11" />{view.segments.map((segment,index) => <circle data-dv-preview-ring key={segment.label} cx="50" cy="50" r="34" pathLength="100" stroke={colors[index]} strokeWidth="11" strokeDasharray={`${segment.value} ${100-segment.value}`} strokeDashoffset={-view.segments.slice(0,index).reduce((sum,item)=>sum+item.value,0)} transform="rotate(-90 50 50)" />)}<text x="50" y="54" textAnchor="middle" fill="#0b293e" fontSize="12" fontWeight="600">Mix</text></svg><ul>{view.segments.map((segment,index) => <li key={segment.label}><i style={{backgroundColor:colors[index]}} />{segment.label}</li>)}</ul></div></div>
        </div>
      </div>
      <div className={styles.sources}><span>Connected sources</span>{["ERP", "Excel", "CRM"].map(label=><span className={styles.sourceChip} key={label}>{label}</span>)}<Icon name="route" className="size-3.5 text-sky-600" /></div>
    </div>
    <figcaption className={styles.caption}><span>Illustrative dashboard</span><span>Your KPIs. Your perspective.</span></figcaption>
  </figure>;
}
