"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Hero from "./Hero";
import Capabilities from "./Capabilities";
import Delivery from "./Delivery";
import Modules from "./Modules";
import Readiness from "./Readiness";
import FAQ from "./FAQ";
import Closing from "./Closing";
import styles from "./OdooPage.module.css";
import { animateOdooSections } from "./sectionMotion";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function OdooPage() {
  const root = useRef(null);
  const pausedRef = useRef(false);
  const syncMotion = useRef(null);
  const scrollTween = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => { pausedRef.current = paused; syncMotion.current?.(); }, [paused]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);
    const page = root.current;
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshFrame;
    const refresh = () => { cancelAnimationFrame(refreshFrame); refreshFrame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); }); };

    media.add({ all: "all", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const q = gsap.utils.selector(page);
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      q("[data-od-step]").forEach((step, index) => {
        ScrollTrigger.create({ trigger: step, start: "top 55%", end: "bottom 55%", onEnter: () => setActiveStep(index), onEnterBack: () => setActiveStep(index) });
      });
      if (conditions.reduced) return;

      const groups = [];
      const entrances = [];
      const track = animation => {
        entrances.push(animation);
        animation.eventCallback("onStart", () => { if (pausedRef.current) animation.progress(1).pause(); });
        return animation;
      };
      const loops = (owner, tweens) => groups.push({ owner, tweens, visible: false });
      const hero = q("[data-od-hero]")[0];
      track(gsap.from(hero.querySelectorAll("[data-od-word]"), { yPercent: 110, opacity: 0, duration: 1.05, stagger: .08, ease: "power4.out" }));
      track(gsap.from(hero.querySelectorAll("[data-od-reveal]"), { y: 24, opacity: 0, duration: .9, stagger: .08, delay: .1, ease: "power3.out" }));
      track(gsap.from(q("[data-od-hero-art]"), { y: 24, opacity: 0, duration: .9, delay: .2, ease: "power3.out" }));
      track(gsap.from(hero.querySelectorAll("[data-od-draw]"), { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.4, stagger: .05, delay: .35, ease: "power2.inOut" }));

      const map = hero.querySelector("[data-od-map]");
      const mapRoutes = map.querySelectorAll("[data-od-map-route]");
      const heroLoops = [gsap.to(map.querySelector("[data-od-map-pulse]"), { opacity: .25, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true })];
      map.querySelectorAll("[data-od-map-particle]").forEach((particle, index) => heroLoops.push(gsap.to(particle, { motionPath: { path: mapRoutes[index], align: mapRoutes[index], alignOrigin: [.5, .5] }, duration: 2.6 + index * .15, delay: index * .2, repeat: -1, repeatDelay: 1.4, ease: "power1.inOut", paused: true })));
      loops(hero, heroLoops);
      track(gsap.from(map.querySelectorAll("[data-od-map-node]"), { y: 8, opacity: 0, stagger: .08, duration: .65, delay: .25, ease: "power3.out" }));

      animateOdooSections(page, { track, loops });
      const sync = () => {
        if (pausedRef.current) entrances.filter(animation => animation.isActive()).forEach(animation => animation.progress(1).pause());
        groups.forEach(group => group.tweens.forEach(tween => tween.paused(document.hidden || pausedRef.current || !group.visible)));
      };
      syncMotion.current = sync;
      const observer = new IntersectionObserver(entries => { entries.forEach(entry => groups.filter(group => group.owner === entry.target).forEach(group => { group.visible = entry.isIntersecting; })); sync(); }, { rootMargin: "80px 0px" });
      groups.forEach(group => observer.observe(group.owner));
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); syncMotion.current = null; };
    }, page);

    // Accordions, module tabs, and the checklist can change page measurements.
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(page);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => { disposed = true; resizeObserver.disconnect(); cancelAnimationFrame(refreshFrame); scrollTween.current?.kill(); media.revert(); syncMotion.current = null; };
  }, []);

  const jump = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault(); scrollTween.current?.kill();
    const offsetY = target.hasAttribute("data-od-step") ? window.innerHeight * .55 - 24 : (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24;
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY, autoKill: true }, duration: 1.15, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-od-page data-motion-paused={paused} className={`${body.className} ${styles.page} relative isolate min-w-0 overflow-clip bg-white text-sky-950`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused(value => !value)} onJump={jump} />
    <Capabilities displayClass={display.className} />
    <Delivery displayClass={display.className} activeStep={activeStep} paused={paused} onJump={jump} />
    <Modules displayClass={display.className} paused={paused} />
    <Readiness displayClass={display.className} />
    <FAQ displayClass={display.className} paused={paused} />
    <Closing displayClass={display.className} />
  </main>;
}
