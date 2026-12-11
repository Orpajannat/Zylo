"use client";

import { useCallback, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--ph-display" });
const body = Inter({ subsets: ["latin"], variable: "--ph-body" });

const CAPABILITIES = [
  { name: "ERP & operations", description: "Connected everyday workflows.", icon: "erp" },
  { name: "Business intelligence", description: "A clearer view of your business.", icon: "chart" },
  { name: "Cloud platforms", description: "A foundation for your data.", icon: "cloud" },
  { name: "AI & analytics", description: "Patterns that inform your plans.", icon: "ai" },
];

function useReducedMotion() {
  const subscribe = useCallback((callback) => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", callback);
    return () => query.removeEventListener("change", callback);
  }, []);
  return useSyncExternalStore(subscribe, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}

function Icon({ type, className = "size-5" }) {
  const paths = {
    erp: ["M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z"],
    chart: ["M4 3v17h17M8 15v-4m5 4V7m5 8V4"],
    cloud: ["M7 18h11a4 4 0 0 0 1-7.9 7 7 0 0 0-13-2A5 5 0 0 0 7 18Z"],
    ai: ["M8 8h8v8H8V8ZM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"],
    arrow: ["M4 12h16m-6-6 6 6-6 6"],
    diagonal: ["M6 18 18 6M6 6h12v12"],
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type].map((d) => <path key={d} d={d} />)}</svg>;
}

export default function ProductHero() {
  const root = useRef(null);
  const scrolling = useRef({ tween: null });
  const reduced = useReducedMotion();

  const goToSection = (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const siteHeader = document.querySelector("body > header");
    scrolling.current.tween?.kill();
    scrolling.current.tween = gsap.to(window, {
      scrollTo: { y: target, offsetY: Math.ceil(siteHeader?.getBoundingClientRect().height || 0) + 16, autoKill: true },
      duration: reduced ? 0 : 1.2, ease: "power2.inOut",
      onComplete: () => {
        const focusTarget = id === "product-solutions" ? target : target.closest("section")?.querySelector("a");
        focusTarget?.focus({ preventScroll: true });
      },
    });
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const el = root.current;
    const scrollState = scrolling.current;
    if (reduced) return () => scrollState.tween?.kill();
    const header = document.querySelector("body > header");
    let visible = false;
    let loops = [];
    const syncMotion = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".ph-eyebrow", { opacity: 0, y: 16, duration: 0.7 })
        .from(".ph-line", { opacity: 0, y: 42, rotationX: -16, transformOrigin: "50% 100%", duration: 1, stagger: 0.13 }, 0.1)
        .from(".ph-copy", { opacity: 0, y: 22, duration: 0.9 }, 0.35)
        .from(".ph-actions", { y: 16, duration: 0.75 }, 0.15)
        .from(".ph-art-entry", { y: 34, scale: 0.91, duration: 1.1 }, 0.1)
        .from(".ph-callout", { opacity: 0, y: 16, duration: 0.75, stagger: 0.12 }, 0.35);
      gsap.utils.toArray(".ph-domain").forEach((item, i) => {
        gsap.from(item, { opacity: 0, y: 20, duration: 0.8, delay: i * 0.05, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 96%", toggleActions: "play none none reverse" } });
      });
      gsap.fromTo(".ph-art-parallax", { y: 0 }, {
        y: 42, ease: "none",
        scrollTrigger: { trigger: el, start: () => "top top+=" + Math.ceil(header?.getBoundingClientRect().height || 0), end: "bottom top", scrub: 1.1, invalidateOnRefresh: true },
      });
      loops = [
        gsap.to(".ph-art-float", { y: -10, rotation: 0.35, transformOrigin: "50% 60%", duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".ph-callout-float", { y: -6, duration: 3.1, stagger: 0.5, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".ph-orbit", { rotation: 360, svgOrigin: "300 240", duration: 42, repeat: -1, ease: "none", paused: true }),
        gsap.to(".ph-connection", { strokeDashoffset: -36, duration: 2.4, repeat: -1, ease: "none", paused: true }),
        gsap.to(".ph-halo", { x: 12, y: -8, scale: 1.04, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
      ];
    }, el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncMotion(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", syncMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
      scrollState.tween?.kill();
      context.revert();
    };
  }, [reduced]);

  return (
    <section ref={root} id="product-hero" aria-labelledby="product-hero-heading" className={[display.variable, body.variable, "relative isolate overflow-x-clip border-b border-[#DFEBF3] bg-[#F7FBFE] font-[family-name:var(--ph-body)] text-[#133D5C]"].join(" ")}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(110deg,#FFFFFF_5%,#F7FBFE_55%,#EBF7FD_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(#82B7D325_1px,transparent_1px)] bg-size-[24px_24px] [mask-image:linear-gradient(110deg,transparent_35%,black_100%)]" />
        <div className="ph-halo absolute -top-32 -right-24 size-[38rem] rounded-full bg-[#D0EFFC]/50 blur-[90px]" />
      </div>

      <div className="container relative mx-auto min-w-0 px-4 pt-10 sm:px-6 sm:pt-12 lg:pt-14">
        <div className="grid min-w-0 items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-5 xl:gap-10">
          <div className="relative z-10 min-w-0 lg:pb-8">
            <p className="ph-eyebrow mb-5 inline-flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#176E98]"><span className="h-px w-7 shrink-0 bg-[#00AEEF]" />Zylo products & platforms</p>
            <h1 id="product-hero-heading" className="font-[family-name:var(--ph-display)] text-[clamp(2.6rem,5.3vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] [overflow-wrap:anywhere]">
              <span className="ph-line block">Your business.</span>{" "}
              <span className="ph-line block text-[#1484B4]">Better connected.</span>
            </h1>
            <p className="ph-copy mt-6 max-w-[34rem] text-sm leading-7 text-[#54738A] sm:text-base sm:leading-8">Bring your operations, data, and decisions together. Explore ERP, analytics, cloud, and AI solutions tailored to how your business works.</p>
            <div className="ph-actions mt-7 flex min-w-0 flex-wrap gap-3 sm:mt-8">
              <a href="#product-solutions" onClick={(event) => goToSection(event, "product-solutions")} className="group inline-flex min-h-12 max-w-full items-center justify-between gap-4 rounded-xl bg-[#087EAE] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-18px_rgba(8,126,174,0.65)] transition-colors hover:bg-[#17508F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAE] motion-reduce:transition-none"><span className="min-w-0 break-words">Explore solutions</span><Icon type="arrow" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></a>
              <a href="#footer-contact-heading" onClick={(event) => goToSection(event, "footer-contact-heading")} className="group inline-flex min-h-12 max-w-full items-center justify-between gap-4 rounded-xl border border-[#C6DEEC] bg-white/80 px-5 py-3 text-sm font-semibold text-[#245678] transition-colors hover:border-[#1686B6] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAE] motion-reduce:transition-none"><span className="min-w-0 break-words">Talk to an expert</span><Icon type="diagonal" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" /></a>
            </div>
            <p className="ph-copy mt-5 text-[11px] leading-6 text-[#5D7B91]">Start with your goals. Connect the right platforms.</p>
          </div>

          <figure className="relative min-w-0">
            <div className="relative isolate aspect-[1.4] min-w-0 sm:aspect-[1.5] lg:aspect-[1.18]">
              <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-[#80BCDC]" viewBox="0 0 600 480" fill="none" aria-hidden="true"><g className="ph-orbit"><ellipse cx="300" cy="240" rx="257" ry="193" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="2 11" /><circle cx="489" cy="110" r="4" fill="#42B7E4" fillOpacity="0.7" /></g><path className="ph-connection" d="M46 305C145 355 166 112 300 164S448 362 554 221" stroke="#58B7DC" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 9" /></svg>
              <div className="ph-art-parallax absolute inset-0">
                <div className="ph-art-entry absolute inset-0">
                  <div className="ph-art-float absolute inset-0">
                    <Image src="/image/product/connected-platforms.webp" alt="Concept illustration of connected operations, analytics, cloud and AI modules sharing a data hub" fill preload fetchPriority="high" sizes="(min-width: 1536px) 760px, (min-width: 1024px) 50vw, 100vw" className="object-contain" />
                  </div>
                </div>
              </div>
              <div className="ph-callout absolute top-2 left-0 hidden max-w-[11rem] sm:block lg:top-7 lg:-left-2">
                <div className="ph-callout-float flex items-center gap-3 rounded-xl border border-[#D2E6F1] bg-white/95 px-3.5 py-3 shadow-[0_15px_40px_-25px_rgba(23,80,143,0.3)] backdrop-blur-sm"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF7FD] text-[#1686B6]"><Icon type="erp" className="size-4" /></span><div className="min-w-0"><p className="text-[11px] font-semibold leading-5 text-[#285B7C]">Connected workflows</p><p className="text-[9px] leading-4 text-[#5C7B92]">ERP + cloud</p></div></div>
              </div>
              <div className="ph-callout absolute right-0 bottom-0 hidden max-w-[11rem] sm:block lg:right-1 lg:bottom-6">
                <div className="ph-callout-float flex items-center gap-3 rounded-xl border border-[#D2E6F1] bg-white/95 px-3.5 py-3 shadow-[0_15px_40px_-25px_rgba(23,80,143,0.3)] backdrop-blur-sm"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF7FD] text-[#1686B6]"><Icon type="chart" className="size-4" /></span><div className="min-w-0"><p className="text-[11px] font-semibold leading-5 text-[#285B7C]">Clearer direction</p><p className="text-[9px] leading-4 text-[#5C7B92]">Analytics + AI</p></div></div>
              </div>
            </div>
            <figcaption className="ph-copy mt-2 flex items-center justify-center gap-2 text-center text-[10px] leading-5 text-[#587B94]"><span className="size-1 shrink-0 rounded-full bg-[#31A7D4]" />From everyday operations to your next decision.</figcaption>
          </figure>
        </div>

        <ul aria-label="Product solution areas" className="mt-8 grid min-w-0 grid-cols-2 gap-x-5 divide-y-0 border-t border-[#DCEAF3] sm:mt-10 sm:gap-x-8 lg:mt-6 lg:grid-cols-4 lg:gap-x-10">
          {CAPABILITIES.map((item) => <li key={item.name} className="ph-domain min-w-0 py-5 sm:py-6">
            <div className="flex min-w-0 items-start gap-2.5"><Icon type={item.icon} className="mt-0.5 size-4 shrink-0 text-[#1686B6]" /><h2 className="min-w-0 text-xs font-semibold leading-5 text-[#315E7C] [overflow-wrap:anywhere] sm:text-sm">{item.name}</h2></div>
            <p className="mt-2 text-[11px] leading-5 text-[#5D7B91] [overflow-wrap:anywhere]">{item.description}</p>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
