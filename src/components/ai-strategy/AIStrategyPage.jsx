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
import { Platforms, WhyZylo } from "./PlatformSections";
import Industries from "./Industries";
import { Challenges, FAQ } from "./Questions";
import Closing from "./Closing";
import styles from "./AIStrategyPage.module.css";
import { animateAISections } from "./sectionMotion";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function AIStrategyPage() {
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

    media.add({ all: "all", desktop: "(min-width: 1024px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const q = gsap.utils.selector(page);
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      q("[data-ai-step]").forEach((step, index) => {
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
      const loops = (owner, tweens, options = {}) => groups.push({ owner, tweens, visible: false, hovered: false, ...options });
      const hero = q("[data-ai-hero]")[0];
      track(gsap.from(hero.querySelectorAll("[data-ai-word]"), { yPercent: 110, opacity: 0, duration: 1.05, stagger: .08, ease: "power4.out" }));
      track(gsap.from(hero.querySelectorAll("[data-ai-reveal]"), { y: 24, opacity: 0, duration: .9, stagger: .08, delay: .1, ease: "power3.out" }));
      track(gsap.from(q("[data-ai-hero-art]"), { y: 26, opacity: 0, duration: 1, delay: .15, ease: "power3.out" }));
      track(gsap.from(hero.querySelectorAll("[data-ai-draw]"), { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.4, stagger: .05, delay: .35, ease: "power2.inOut" }));

      const map = hero.querySelector("[data-ai-map]");
      const mapRoutes = map.querySelectorAll("[data-ai-map-route]");
      const heroLoops = [gsap.to(map.querySelector("[data-ai-map-pulse]"), { opacity: .25, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true })];
      map.querySelectorAll("[data-ai-map-particle]").forEach((particle,index) => heroLoops.push(gsap.to(particle, { motionPath: { path: mapRoutes[index], align: mapRoutes[index], alignOrigin: [.5,.5] }, duration: 2.8+index*.2, delay: index*.18, repeat: -1, repeatDelay: .8, ease: "power1.inOut", paused: true })));
      loops(hero,heroLoops);
      track(gsap.from(map.querySelectorAll("[data-ai-map-source]"), { y: 8, opacity: 0, stagger: .1, duration: .7, delay: .25, ease: "power3.out" }));

      animateAISections(page, { desktop: conditions.desktop, track, loops });

      const sync = () => {
        if (pausedRef.current) entrances.filter(animation => animation.isActive()).forEach(animation => animation.progress(1).pause());
        groups.forEach(group => group.tweens.forEach(tween => tween.paused(document.hidden || pausedRef.current || !group.visible || group.hovered)));
      };
      syncMotion.current = sync;
      const observer = new IntersectionObserver(entries => { entries.forEach(entry => groups.filter(group => group.owner === entry.target).forEach(group => { group.visible = entry.isIntersecting; })); sync(); }, { rootMargin: "80px 0px" });
      const hoverCleanup = [];
      groups.forEach(group => {
        observer.observe(group.owner);
        if (!group.pauseOnHover) return;
        const enter = event => { if (event.pointerType === "mouse") { group.hovered = true; sync(); } };
        const leave = () => { group.hovered = false; sync(); };
        group.owner.addEventListener("pointerenter", enter);
        group.owner.addEventListener("pointerleave", leave);
        hoverCleanup.push(() => { group.owner.removeEventListener("pointerenter", enter); group.owner.removeEventListener("pointerleave", leave); });
      });
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); hoverCleanup.forEach(remove => remove()); document.removeEventListener("visibilitychange", sync); syncMotion.current = null; };
    }, page);

    // Native accordions and industry tabs change the document's measurements.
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
    const offsetY = target.hasAttribute("data-ai-step") ? window.innerHeight * .55 - 24 : (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24;
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY, autoKill: true }, duration: 1.15, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-ai-page data-motion-paused={paused} className={`${body.className} ${styles.page} relative isolate min-w-0 overflow-clip bg-white text-sky-950`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused(value => !value)} onJump={jump} />
    <Capabilities displayClass={display.className} />
    <Delivery displayClass={display.className} activeStep={activeStep} paused={paused} onJump={jump} />
    <WhyZylo displayClass={display.className} />
    <Platforms displayClass={display.className} paused={paused} onToggleMotion={() => setPaused(value => !value)} />
    <Industries displayClass={display.className} paused={paused} />
    <Challenges displayClass={display.className} paused={paused} />
    <FAQ displayClass={display.className} paused={paused} />
    <Closing displayClass={display.className} />
  </main>;
}
