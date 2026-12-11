"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Inter } from "next/font/google";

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

function useMediaQuery(query) {
  const subscribe = useCallback((callback) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }, [query]);
  const snapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

function IndustryIcon({ item, className = "size-5" }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon.map((d) => <path key={d} d={d} />)}</svg>;
}

function Arrow({ className = "size-4" }) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>;
}

export default function IndustriesBenefits() {
  const root = useRef(null);
  const tablist = useRef(null);
  const contactScroll = useRef({ tween: null });
  const [activeIndex, setActiveIndex] = useState(2);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const wide = useMediaQuery("(min-width: 1024px)");
  const selected = INDUSTRIES[activeIndex];

  const onTabKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % INDUSTRIES.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + INDUSTRIES.length - 1) % INDUSTRIES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = INDUSTRIES.length - 1;
    else return;
    event.preventDefault();
    setActiveIndex(next);
    tablist.current.querySelectorAll('[role="tab"]')[next].focus({ preventScroll: !wide });
  };

  const goToContact = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById("contact-form");
    if (!target) return;
    event.preventDefault();
    const headerHeight = Math.ceil(document.querySelector("body > header")?.getBoundingClientRect().height || 0);
    contactScroll.current.tween?.kill();
    contactScroll.current.tween = gsap.to(window, {
      scrollTo: { y: target, offsetY: headerHeight + 16, autoKill: true },
      duration: reduced ? 0 : 1.3, ease: "power2.inOut",
      onComplete: () => target.querySelector("input")?.focus({ preventScroll: true }),
    });
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const el = root.current;
    const context = gsap.context(() => {
      gsap.fromTo(".ib-content", { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 }, {
        opacity: 1, y: 0, duration: reduced ? 0 : 0.55, ease: "power3.out",
        onComplete: () => ScrollTrigger.refresh(true),
      });
      gsap.fromTo(".ib-benefit", { opacity: reduced ? 1 : 0, x: reduced ? 0 : 10 }, {
        opacity: 1, x: 0, duration: reduced ? 0 : 0.45, stagger: reduced ? 0 : 0.055, ease: "power2.out",
      });
      gsap.fromTo(".ib-sector-icon", { scale: reduced ? 1 : 0.78, opacity: reduced ? 1 : 0 }, {
        scale: 1, opacity: 1, duration: reduced ? 0 : 0.65, ease: "back.out(1.3)",
      });
    }, el);
    return () => context.revert();
  }, [activeIndex, reduced]);

  useEffect(() => {
    const list = tablist.current;
    const tab = list.querySelectorAll('[role="tab"]')[activeIndex];
    if (wide) { list.scrollLeft = 0; return; }
    const left = tab.offsetLeft - list.offsetLeft;
    const right = left + tab.offsetWidth;
    if (left < list.scrollLeft || right > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduced ? "instant" : "smooth" });
    }
  }, [activeIndex, reduced, wide]);

  useEffect(() => {
    const scrollState = contactScroll.current;
    if (reduced) return () => scrollState.tween?.kill();
    const el = root.current;
    let visible = false;
    let loops = [];
    const sync = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
    const context = gsap.context(() => {
      gsap.from(".ib-intro", { opacity: 0, y: 24, duration: 0.85, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      gsap.from(".ib-workspace", { opacity: 0, y: 30, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: ".ib-workspace", start: "top 94%", once: true } });
      gsap.fromTo(".ib-panorama", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ".ib-scene", start: "top bottom", end: "bottom top", scrub: 1.1 } });
      gsap.fromTo(".ib-scroll-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 35%", scrub: 0.8 } });
      loops = [
        gsap.to(".ib-orbit", { rotation: 360, svgOrigin: "60 60", duration: 32, ease: "none", repeat: -1, paused: true }),
        gsap.to(".ib-pulse", { scale: 1.12, opacity: 0.4, svgOrigin: "60 60", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
        gsap.to(".ib-flow", { strokeDashoffset: -24, duration: 1.8, ease: "none", repeat: -1, paused: true }),
        gsap.to(".ib-glow", { x: 20, y: -16, duration: 8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
      ];
    }, el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scrollState.tween?.kill();
      context.revert();
    };
  }, [reduced]);

  return (
    <section ref={root} id="industries" aria-labelledby="industries-heading" className={[display.variable, body.variable, "relative isolate overflow-x-clip bg-[#F5FAFD] py-12 font-[family-name:var(--ib-body)] text-[#123553] sm:py-16 lg:py-20"].join(" ")}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <Image src="/image/industries/connected-city-daylight.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(245,250,253,0.95),rgba(245,250,253,0.55)_70%,rgba(245,250,253,0.7))]" />
        <div className="absolute inset-0 bg-[radial-gradient(#17508F15_1px,transparent_1px)] bg-size-[28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="ib-glow absolute -right-40 -top-48 size-[42rem] rounded-full bg-[#087DC4]/10 blur-[100px]" />
      </div>

      <div className="container mx-auto min-w-0 px-4 sm:px-6">
        <header className="grid min-w-0 gap-6 lg:grid-cols-[1fr_17rem] lg:items-end lg:gap-12">
          <div className="min-w-0">
            <p className="ib-intro mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#147FAE]"><span className="size-1.5 shrink-0 rounded-full bg-[#00AEEF]" />Industry intelligence</p>
            <h2 id="industries-heading" className="ib-intro max-w-[24ch] font-[family-name:var(--ib-display)] text-[clamp(2rem,3.6vw,3.5rem)] font-semibold leading-[1.08] tracking-tight [overflow-wrap:anywhere]">Industries benefiting from <span className="text-[#147FAE]">data management solutions.</span></h2>
          </div>
          <div className="ib-intro border-l border-[#00AEEF]/25 pl-5">
            <p className="text-sm leading-6 text-[#5C778D]">Different industries. One connected foundation for better decisions.</p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#147FAE]">10 industries. Tailored possibilities.</p>
          </div>
        </header>

        <div className="ib-workspace mt-8 grid min-w-0 overflow-hidden rounded-3xl border border-[#D6E5EF] bg-white/90 shadow-[0_25px_80px_-35px_rgba(23,80,143,0.2)] sm:mt-10 lg:grid-cols-[15.5rem_1fr] xl:mt-12">
          <div className="min-w-0 border-b border-[#DCE8F1] bg-[#F1F8FC]/95 lg:flex lg:flex-col lg:border-r lg:border-b-0">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-5 pb-3 sm:px-5 lg:pt-6 lg:pb-4">
              <p id="industry-selector-label" className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#52738D]">Explore your industry</p>
              <span className="text-[10px] text-[#668398] lg:hidden">Swipe to explore →</span>
            </div>
            <div ref={tablist} role="tablist" aria-labelledby="industry-selector-label" aria-orientation={wide ? "vertical" : "horizontal"} className="relative flex min-w-0 gap-1 overflow-x-auto overscroll-x-contain px-3 pb-3 [scrollbar-color:#356182_transparent] [scrollbar-width:thin] lg:grid lg:gap-0.5 lg:overflow-x-visible lg:px-3 lg:pb-5">
              {INDUSTRIES.map((item, i) => {
                const active = i === activeIndex;
                return <button key={item.name} type="button" role="tab" id={"industry-tab-" + i} aria-controls={"industry-panel-" + i} aria-selected={active} tabIndex={active ? 0 : -1} onClick={() => setActiveIndex(i)} onKeyDown={(event) => onTabKeyDown(event, i)} className={["relative flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#147FAE] motion-reduce:transition-none lg:w-full", active ? "bg-[#E3F2FC] text-[#123553]" : "text-[#52718B] hover:bg-[#E9F5FC] hover:text-[#123553]"].join(" ")}>
                  <span className={["absolute top-3 bottom-3 left-0 w-0.5 rounded-full", active ? "bg-[#35CAFF]" : "bg-transparent"].join(" ")} aria-hidden="true" />
                  <IndustryIcon item={item} className={["size-[18px] shrink-0", active ? "text-[#147FAE]" : "text-[#7D9FB9]"].join(" ")} />
                  <span className="min-w-0 text-[13px] font-medium leading-5 [overflow-wrap:anywhere]">{item.name}</span>
                  <span className={["ml-auto shrink-0 pl-2 text-[9px] tabular-nums", active ? "text-[#147FAE]" : "text-[#6D8AA0]"].join(" ")} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </button>;
              })}
            </div>
            <div className="mt-auto hidden border-t border-[#DCE8F1] px-6 py-5 lg:block">
              <svg viewBox="0 0 180 18" className="mb-3 h-5 w-36 max-w-full" fill="none" aria-hidden="true"><path d="M4 9h172" stroke="#C6DDEB" /><path className="ib-flow" d="M4 9h172" stroke="#1A96C4" strokeDasharray="3 9" /><circle cx="4" cy="9" r="3" fill="#269DC9" /><circle cx="176" cy="9" r="3" fill="#269DC9" /></svg>
              <p className="text-[11px] leading-5 text-[#698397]">Connected data.<br />Industry-specific possibilities.</p>
            </div>
          </div>

          <div className="relative isolate min-w-0 bg-white/85">
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true"><Image src="/image/industries/connected-city-daylight.webp" alt="" fill sizes="(min-width: 1024px) 72vw, 100vw" className="object-cover opacity-[0.07]" /></div>
            <div className="ib-scene relative isolate flex min-h-[220px] flex-col justify-between overflow-hidden p-5 sm:min-h-[260px] sm:p-7 lg:min-h-[270px] xl:min-h-[290px]">
              <div className="ib-panorama pointer-events-none absolute -inset-y-[8%] inset-x-0 -z-20" aria-hidden="true"><Image src="/image/industries/connected-city-daylight.webp" alt="" fill sizes="(min-width: 1536px) 1080px, (min-width: 1024px) 72vw, 100vw" className="object-cover object-[65%_58%]" /></div>
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0)_35%,#FFFFFF_100%)]" aria-hidden="true" />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <p className="rounded-full border border-white/80 bg-[#F5FAFD]/70 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.13em] text-[#315D7C] backdrop-blur-sm">One connected ecosystem</p>
                <span className="text-[10px] font-medium tabular-nums text-[#204F74]" aria-hidden="true">{String(activeIndex + 1).padStart(2, "0")} <span className="text-[#577990]">/ 10</span></span>
              </div>
              <div className="ib-sector-icon relative my-3 flex size-24 items-center justify-center self-end sm:mr-5 sm:size-28" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="absolute inset-0 size-full" fill="none"><circle className="ib-orbit" cx="60" cy="60" r="53" stroke="#178FC1" strokeOpacity="0.55" strokeDasharray="2 8" /><circle className="ib-pulse" cx="60" cy="60" r="41" stroke="#279BCC" strokeOpacity="0.5" /><circle cx="60" cy="60" r="31" fill="#FFFFFF" fillOpacity="0.85" stroke="#369AC7" strokeOpacity="0.4" /></svg>
                <IndustryIcon item={selected} className="relative size-8 text-[#1774A5]" />
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-medium uppercase tracking-[0.15em] text-[#426C89]" aria-hidden="true"><span>Capture</span><span className="h-px w-6 bg-[#168CBD]/35" /><span>Connect</span><span className="h-px w-6 bg-[#168CBD]/35" /><span>Decide</span></div>
            </div>

            {INDUSTRIES.map((item, i) => <div key={item.name} id={"industry-panel-" + i} role="tabpanel" aria-labelledby={"industry-tab-" + i} tabIndex={0} hidden={activeIndex !== i} className="min-w-0 outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-[#147FAE]">
              {activeIndex === i && <div className="ib-content grid min-w-0 gap-7 px-5 pb-7 sm:gap-8 sm:px-7 sm:pb-8 xl:grid-cols-[1fr_1fr] xl:gap-9">
                <div className="min-w-0">
                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#147FAE]">Data management for</p>
                  <h3 className="font-[family-name:var(--ib-display)] text-[clamp(1.8rem,2.5vw,2.7rem)] font-semibold leading-[1.08] tracking-tight [overflow-wrap:anywhere]">{item.name}</h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#355E7C] [overflow-wrap:anywhere]">{item.focus}</p>
                  <p className="mt-4 text-sm leading-7 text-[#526E84] [overflow-wrap:anywhere]">{item.description}</p>
                  <Link href="#contact-form" onClick={goToContact} className="group mt-6 inline-flex min-h-11 max-w-full items-center gap-3 rounded-lg border border-[#B8D7E9] px-4 py-2.5 text-xs font-semibold text-[#17508F] transition-colors hover:border-[#168CBD] hover:bg-[#E9F5FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#147FAE] motion-reduce:transition-none"><span className="min-w-0 break-words">Discuss your industry</span><Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></Link>
                </div>
                <div className="min-w-0 border-t border-[#DCE8F1] pt-5 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-7">
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#63829A]">Where your data makes a difference</p>
                  <ul className="divide-y divide-[#DFEAF2]">
                    {item.benefits.map((benefit, index) => <li key={benefit} className="ib-benefit flex min-w-0 items-start gap-3 py-3.5"><span className="mt-0.5 shrink-0 text-[9px] font-medium tabular-nums leading-5 text-[#1883AF]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0 text-sm font-medium leading-6 text-[#2D526E] [overflow-wrap:anywhere]">{benefit}</span></li>)}
                  </ul>
                </div>
              </div>}
            </div>)}
          </div>
        </div>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[10px] leading-5 text-[#617E94] sm:mt-7">
          <p>Built around your workflows. Connected by your data.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1"><span>ERP integration</span><span className="text-[#ADC4D5]" aria-hidden="true">/</span><span>Business intelligence</span><span className="text-[#ADC4D5]" aria-hidden="true">/</span><span>Data engineering</span></p>
        </footer>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#E3F2FC]" aria-hidden="true"><div className="ib-scroll-progress h-full origin-left bg-[#2AC2F8]" /></div>
    </section>
  );
}
