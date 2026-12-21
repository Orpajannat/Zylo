"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Hero from "./Hero";
import Capabilities from "./Capabilities";
import Delivery from "./Delivery";
import { Platforms, WhyZylo } from "./PlatformSections";
import Industries from "./Industries";
import { Challenges, FAQ } from "./Questions";
import Closing from "./Closing";
import styles from "./DataVisualizationPage.module.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function DataVisualizationPage() {
  const root = useRef(null);
  const scrollTween = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const page = root.current;
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshFrame;
    const refresh = () => { cancelAnimationFrame(refreshFrame); refreshFrame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); }); };

    media.add({ all: "all", desktop: "(min-width: 1024px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const q = gsap.utils.selector(page);
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      q("[data-dv-step]").forEach((step, index) => {
        ScrollTrigger.create({ trigger: step, start: "top 55%", end: "bottom 55%", onEnter: () => setActiveStep(index), onEnterBack: () => setActiveStep(index) });
      });
      if (conditions.reduced) return;

      const hero = q("[data-dv-hero]")[0];
      gsap.from(hero.querySelectorAll("[data-dv-word]"), { yPercent: 115, rotationX: -20, opacity: 0, duration: 1.05, stagger: .08, ease: "power4.out" });
      gsap.from(hero.querySelectorAll("[data-dv-reveal]"), { y: 24, opacity: 0, duration: .9, stagger: .08, delay: .1, ease: "power3.out" });
      gsap.from(q("[data-dv-hero-art]"), { y: 24, opacity: 0, duration: .8, delay: .2, ease: "power3.out" });

      // Keep triggers until media cleanup; removing them during refresh can
      // interfere with measurements when a breakpoint changes mid-page.
      q("[data-dv-section]").forEach(section => {
        const words = section.querySelectorAll("[data-dv-word]");
        if (words.length) gsap.from(words, { yPercent: 115, opacity: 0, duration: .95, stagger: .045, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 88%", toggleActions: "play none none none" } });
      });
      q("[data-dv-section] [data-dv-reveal]").forEach(element => gsap.from(element, { y: 22, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 94%", toggleActions: "play none none none" } }));
      q("[data-dv-card]").forEach(card => {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 94%", toggleActions: "play none none none" } });
        timeline.from(card, { y: 40, opacity: 0, duration: .9, ease: "power3.out" });
        const paths = card.querySelectorAll("[data-dv-draw]");
        const bars = card.querySelectorAll("[data-dv-bar]");
        if (paths.length) timeline.from(paths, { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.1, stagger: .06, ease: "power2.inOut" }, .15);
        if (bars.length) timeline.from(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: .9, stagger: .07, ease: "power3.out" }, .15);
      });
      const delivery = q("[data-dv-delivery]")[0];
      gsap.fromTo(q("[data-dv-delivery-line]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: delivery, start: "top 40%", end: "bottom 65%", scrub: .8 } });

    }, page);

    // Native accordions and industry tabs change the document's measurements.
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(page);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => { disposed = true; resizeObserver.disconnect(); cancelAnimationFrame(refreshFrame); scrollTween.current?.kill(); media.revert(); };
  }, []);

  const jump = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault(); scrollTween.current?.kill();
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY: (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24, autoKill: true }, duration: 1.15, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-dv-page data-motion-paused={paused} className={`${body.className} ${styles.page} relative isolate min-w-0 overflow-clip bg-white text-sky-950`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused(value => !value)} onJump={jump} />
    <Capabilities displayClass={display.className} />
    <Delivery displayClass={display.className} activeStep={activeStep} />
    <WhyZylo displayClass={display.className} />
    <Platforms displayClass={display.className} />
    <Industries displayClass={display.className} />
    <Challenges displayClass={display.className} />
    <FAQ displayClass={display.className} />
    <Closing displayClass={display.className} />
  </main>;
}
