"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import styles from "./IndustriesBenefits.module.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--ib-display" });
const body = Inter({ subsets: ["latin"], variable: "--ib-body" });

// Industry names and Real Estate copy are preserved from the reference.
// The other nine descriptions and benefit lists are draft editorial content.
const INDUSTRIES = [
  {
    name: "Retail", focus: "From transactions to customer understanding",
    description: "Connect sales, inventory, and customer information in one dependable data environment. Zylo helps retail teams see demand more clearly, coordinate stock, and make informed decisions across stores and channels.",
    benefits: ["Sales and inventory visibility", "Customer insights and CRM", "Demand forecasting", "Store and channel reporting", "Purchasing and replenishment planning"],
    icon: ["M3 9h18l-2-5H5L3 9Z", "M4 9v11h16V9M9 20v-7h6v7M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"],
  },
  {
    name: "Manufacturing", focus: "A connected view of the production floor",
    description: "Bring production, purchasing, inventory, and finance together. Zylo supports clearer operational reporting and data-driven planning so manufacturers can follow materials, understand performance, and coordinate their processes.",
    benefits: ["Production planning and scheduling", "Material and inventory tracking", "Equipment performance reporting", "Quality and process visibility", "Cost and resource analysis"],
    icon: ["M3 21V10l6 3V8l6 3V4h5l1 17H3ZM7 17h1m4 0h1m4 0h1"],
  },
  {
    name: "Real Estate", focus: "Clarity across the entire property lifecycle",
    description: "Custom ERP modules support the full property lifecycle, from lead capture to lease management. Zylo improves revenue realization by automating billing and tracking asset utilization across portfolios.",
    benefits: ["Property portfolio management", "Lead tracking and CRM", "Automated billing and leasing", "Maintenance request tracking", "Project milestone monitoring"],
    icon: ["M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2m-2 4h2m-2 4h2m7-3h1m-1 4h1"],
  },
  {
    name: "Healthcare", focus: "Better visibility for complex operations",
    description: "Organize administrative, inventory, and financial workflows on a connected foundation. Zylo helps healthcare organizations bring operational data together for clearer reporting, resource planning, and day-to-day coordination.",
    benefits: ["Administrative workflow integration", "Medical inventory tracking", "Resource and capacity planning", "Financial and operational reporting", "Consistent data across departments"],
    icon: ["M4 21V7h16v14M8 7V3h8v4M2 21h20M10 21v-5h4v5M12 9v4m-2-2h4"],
  },
  {
    name: "Logistics", focus: "Connect every step of the supply chain",
    description: "Turn fragmented shipment, warehouse, and supplier data into a shared operational view. Zylo helps logistics teams track workflows, understand delivery performance, and plan capacity with more consistent information.",
    benefits: ["Shipment and delivery visibility", "Warehouse inventory management", "Supplier and order coordination", "Capacity and demand planning", "Transport performance dashboards"],
    icon: ["M2 5h12v12H2V5Zm12 5h4l4 4v3h-8M7 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm13 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z"],
  },
  {
    name: "Telecommunications", focus: "Make high-volume data easier to act on",
    description: "Bring customer, service, and operational data into scalable pipelines and reporting tools. Zylo helps telecommunications teams analyze large datasets and develop a clearer view of service performance and business demand.",
    benefits: ["Scalable data engineering", "Service performance dashboards", "Customer and subscription reporting", "Demand and capacity analysis", "Automated multi-source reporting"],
    icon: ["M12 9v12m-4 0h8M9 6a4 4 0 0 0 0 6m6-6a4 4 0 0 1 0 6M6 3a8 8 0 0 0 0 12M18 3a8 8 0 0 1 0 12"],
  },
  {
    name: "Fintech", focus: "A stronger foundation for financial insights",
    description: "Connect transaction, customer, and business data to support dependable analysis. Zylo helps fintech teams structure complex information, automate recurring reports, and develop insights for planning and operational decisions.",
    benefits: ["Transaction data integration", "Customer behavior analysis", "Automated reporting pipelines", "Financial performance dashboards", "Scalable analytics foundations"],
    icon: ["M3 5h18v14H3V5Zm0 4h18M6 15h3m6-1 2-2 2 2m-2-2v5"],
  },
  {
    name: "Food & Beverage", focus: "Visibility from procurement to delivery",
    description: "Unify purchasing, inventory, production, and sales information. Zylo helps food and beverage businesses follow their operational processes, understand product demand, and coordinate resources through connected ERP and analytics.",
    benefits: ["Ingredient and stock tracking", "Production and purchasing planning", "Batch and process reporting", "Sales and demand analysis", "Cost and resource visibility"],
    icon: ["M5 3v6a3 3 0 0 0 6 0V3M8 3v18M18 3c-4 3-4 9 0 9m0-9v18"],
  },
  {
    name: "Banking", focus: "Bring reporting and business data together",
    description: "Create a consistent view of financial and operational information across teams. Zylo supports structured data integration and interactive reporting to help banking organizations understand performance and plan with clearer evidence.",
    benefits: ["Multi-source data consolidation", "Financial reporting dashboards", "Customer and portfolio insights", "Operational performance analysis", "Automated reporting workflows"],
    icon: ["m2 8 10-5 10 5H2Zm2 3v7m5-7v7m6-7v7m5-7v7M2 21h20M3 18h18"],
  },
  {
    name: "Hospitality", focus: "Connect the business behind each guest experience",
    description: "Bring bookings, purchasing, inventory, and finance into a connected operational picture. Zylo helps hospitality teams coordinate workflows, understand demand, and turn business information into practical planning insights.",
    benefits: ["Booking and revenue reporting", "Purchasing and inventory control", "Guest and customer insights", "Resource and workforce planning", "Property performance dashboards"],
    icon: ["M3 21V3h18v18M1 21h22M9 21v-5h6v5M7 7h2m6 0h2M7 11h2m6 0h2"],
  },
];

const POSITIONS = INDUSTRIES.map((_, index) => {
  const angle = (index * 36 - 90) * Math.PI / 180;
  return { x: 300 + Math.cos(angle) * 220, y: 300 + Math.sin(angle) * 220 };
});

function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} /></svg>;
}

function IndustryIcon({ item }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon.map((d) => <path key={d} d={d} />)}</svg>;
}

export default function IndustriesBenefits() {
  const root = useRef(null);
  const map = useRef(null);
  const panel = useRef(null);
  const nodes = useRef([]);
  const [activeIndex, setActiveIndex] = useState(2);
  const selected = INDUSTRIES[activeIndex];

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const element = root.current;
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-title-line] > span", {
          yPercent: 110, rotation: 2, duration: 1.1, stagger: .12, ease: "power4.out",
          scrollTrigger: { trigger: element, start: "top 80%", once: true },
        });
        gsap.from("[data-intro]", {
          opacity: 0, y: 25, duration: .8, stagger: .1, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 78%", once: true },
        });
        gsap.from("[data-node-visual]", {
          opacity: 0, scale: .3, y: 35, duration: .8, stagger: { amount: .7, from: "random" }, ease: "back.out(1.5)",
          scrollTrigger: { trigger: map.current, start: "top 80%", once: true },
        });
        gsap.from("[data-hub]", {
          scale: .6, opacity: 0, duration: 1, ease: "back.out(1.5)",
          scrollTrigger: { trigger: map.current, start: "top 80%", once: true },
        });
        gsap.set("[data-orbit-ring], [data-orbit-decoration]", { svgOrigin: "300 300", smoothOrigin: false });
        gsap.fromTo("[data-orbit-ring]", { rotation: -45, scale: .7, opacity: 0 }, {
          rotation: 0, scale: 1, opacity: 1, ease: "power2.out",
          scrollTrigger: { trigger: map.current, start: "top 85%", end: "center 55%", scrub: 1.2 },
        });
        element.querySelectorAll("[data-connection]").forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0, ease: "none",
            scrollTrigger: { trigger: map.current, start: "top 78%", end: "center 52%", scrub: 1 },
          });
        });
        gsap.to("[data-orbit-decoration]", {
          rotation: 90, svgOrigin: "300 300", ease: "none",
          scrollTrigger: { trigger: map.current, start: "top bottom", end: "bottom top", scrub: 1.5 },
        });
        gsap.from("[data-detail-shell]", {
          opacity: 0, x: 40, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: panel.current, start: "top 88%", once: true },
        });
        gsap.from("[data-bottom]", {
          opacity: 0, y: 25, duration: .8, stagger: .1,
          scrollTrigger: { trigger: `.${styles.bottom}`, start: "top 92%", once: true },
        });

        // The hub breathes only while the map is visible.
        const pulse = gsap.to("[data-hub-halo]", { scale: 1.13, opacity: .3, duration: 2.7, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true });
        let visible = false;
        const sync = () => pulse.paused(!visible || document.hidden);
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
        observer.observe(map.current);
        document.addEventListener("visibilitychange", sync);
        return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
      });
    }, element);
    return () => { media.revert(); context.revert(); };
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo("[data-detail]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55, stagger: .055, ease: "power3.out" });
        gsap.fromTo("[data-active-path]", { strokeDashoffset: 24 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" });
      }, root.current);
      return () => context.revert();
    });
    return () => media.revert();
  }, [activeIndex]);

  const select = (index, focus = false) => {
    const next = (index + INDUSTRIES.length) % INDUSTRIES.length;
    setActiveIndex(next);
    if (focus) nodes.current[next]?.focus({ preventScroll: true });
  };

  const onNodeKeyDown = (event, index) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") select(index + 1, true);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") select(index - 1, true);
    else if (event.key === "Home") select(0, true);
    else if (event.key === "End") select(INDUSTRIES.length - 1, true);
    else return;
    event.preventDefault();
  };

  return (
    <section ref={root} id="industries" aria-labelledby="industries-heading" className={`${styles.section} ${display.variable} ${body.variable}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow} data-intro><span /> One connected world</p>
            <h2 id="industries-heading" className={styles.heading}>
              <span data-title-line><span>Made for <em>your world.</em></span></span>
              <span data-title-line><span>Built around your data.</span></span>
            </h2>
          </div>
          <div className={styles.intro} data-intro>
            <p>Every industry has its own moving parts.<br />We bring them together.</p>
            <a href="#industry-map">Find your connection <Arrow /></a>
          </div>
        </header>

        <div className={styles.workspace}>
          <div className={styles.mapColumn}>
            <div className={styles.mapLegend} data-intro><span className={styles.liveDot} /> Your industry, connected <span>10 sectors</span></div>
            <div ref={map} id="industry-map" className={styles.map}>
              <svg className={styles.connections} viewBox="0 0 600 600" fill="none" aria-hidden="true">
                <circle cx="300" cy="300" r="270" stroke="#e8f0f6" strokeDasharray="2 8" />
                <g data-orbit-ring><circle cx="300" cy="300" r="173" stroke="#d9eaf5" /><circle cx="300" cy="300" r="220" stroke="#e4eef6" /></g>
                <g data-orbit-decoration><path d="M300 127a173 173 0 0 1 173 173" stroke="#a6d9f4" strokeWidth="2" /><circle cx="300" cy="127" r="4" fill="#79c5eb" /><circle cx="127" cy="300" r="3" fill="#b5cfe1" /></g>
                {POSITIONS.map((point, i) => <path key={i} data-connection d={`M300 300 Q${300 + (point.x - 300) * .7} ${300 + (point.y - 300) * .25} ${point.x} ${point.y}`} stroke="#d9e6f0" strokeWidth="1.2" />)}
                <path key={activeIndex} data-active-path d={`M300 300 Q${300 + (POSITIONS[activeIndex].x - 300) * .7} ${300 + (POSITIONS[activeIndex].y - 300) * .25} ${POSITIONS[activeIndex].x} ${POSITIONS[activeIndex].y}`} stroke="#059ee0" strokeWidth="2" strokeDasharray="5 7" />
              </svg>

              <div className={styles.hubPosition} aria-hidden="true">
                <div className={styles.hub} data-hub>
                  <span className={styles.hubHalo} data-hub-halo />
                  <span className={styles.hubMark}>zylo<span>.</span></span>
                  <span className={styles.hubCaption}>Your data. Connected.</span>
                  <span className={styles.hubStatus}><span /> A clearer picture</span>
                </div>
              </div>

              <div className={styles.nodes} role="group" aria-label="Choose an industry. Arrow keys move between industries.">
                {INDUSTRIES.map((item, i) => <button
                  key={item.name}
                  ref={(node) => { nodes.current[i] = node; }}
                  type="button"
                  id={`industry-choice-${i}`}
                  className={styles.node}
                  style={{ "--node-x": `${POSITIONS[i].x / 6}%`, "--node-y": `${POSITIONS[i].y / 6}%` }}
                  aria-label={item.name}
                  aria-pressed={activeIndex === i}
                  aria-controls="industry-details"
                  onClick={() => select(i)}
                  onKeyDown={(event) => onNodeKeyDown(event, i)}
                ><span className={styles.nodeVisual} data-node-visual><span className={styles.nodeIcon}><IndustryIcon item={item} /><span className={styles.nodeIndex}>{String(i + 1).padStart(2, "0")}</span></span><span className={styles.nodeLabel}>{item.name === "Telecommunications" ? <><span className={styles.fullName}>{item.name}</span><span className={styles.shortName}>Telecom</span></> : item.name}</span></span></button>)}
              </div>
            </div>
            <p className={styles.mapHint}><span /> Select a sector to see what’s possible.</p>
          </div>

          <div ref={panel} className={styles.detailShell} data-detail-shell>
            <div className={styles.detailTop}><span>Industry in focus</span><div className={styles.stepper}><span>{String(activeIndex + 1).padStart(2, "0")} <i>/ 10</i></span><button type="button" onClick={() => select(activeIndex - 1)} aria-label="Previous industry"><Arrow /></button><button type="button" onClick={() => select(activeIndex + 1)} aria-label="Next industry"><Arrow /></button></div></div>
            <div id="industry-details" role="region" aria-labelledby="industry-detail-title" className={styles.details}>
              <div key={selected.name}>
                <div className={styles.detailTitle} data-detail><span className={styles.detailIcon}><IndustryIcon item={selected} /></span><h3 id="industry-detail-title">{selected.name}</h3></div>
                <p className={styles.focus} data-detail>{selected.focus}</p>
                <p className={styles.description} data-detail>{selected.description}</p>
                <div className={styles.benefitsHeader} data-detail><span>What this unlocks</span><span>05 capabilities</span></div>
                <ul className={styles.benefits}>
                  {selected.benefits.map((benefit, index) => <li key={benefit} data-detail><span className={styles.check}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 8 2.5 2.5L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>{benefit}<span className={styles.benefitIndex}>{String(index + 1).padStart(2, "0")}</span></li>)}
                </ul>
                <Link className={styles.contact} href="/contact#contact-form" data-detail><span>Let’s connect your business</span><span><Arrow diagonal /></span></Link>
              </div>
            </div>
            <p className={styles.srOnly} role="status">Showing {selected.name} industry solutions.</p>
          </div>
        </div>

        <footer className={styles.bottom}>
          <p data-bottom><span className={styles.bottomIcon}><Arrow diagonal /></span>Different industries. <strong>Shared possibilities.</strong></p>
          <div className={styles.services} data-bottom><span>ERP integration</span><span>Business intelligence</span><span>Data engineering</span></div>
        </footer>
      </div>
    </section>
  );
}
