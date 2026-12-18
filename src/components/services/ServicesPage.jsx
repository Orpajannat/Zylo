"use client";

import { useEffect, useRef, useState } from "react";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Hero from "./Hero";
import OutcomeExplorer from "./OutcomeExplorer";
import ServiceDirectory from "./ServiceDirectory";
import DeliveryProcess from "./DeliveryProcess";
import ContactCTA from "./ContactCTA";
import { outcomes, services } from "./servicesData";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function ServicesPage() {
  const root = useRef(null);
  const syncMotion = useRef(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [activeOutcome, setActiveOutcome] = useState("insight");
  const [activeService, setActiveService] = useState("analytics");

  useEffect(() => { pausedRef.current = paused; syncMotion.current?.(); }, [paused]);

  useEffect(() => {
    const page = root.current;
    const hero = page.querySelector("[data-services-hero]");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let loops = [];
    let visible = false;
    const entrances = [];
    const sync = () => loops.forEach(animation => {
      if (pausedRef.current || document.hidden || !visible) animation.pause();
      else animation.play();
    });
    const buildMotion = () => {
      loops.forEach(animation => animation.cancel());
      loops = [];
      page.dataset.motion = media.matches ? "reduced" : "animated";
      if (media.matches) { entrances.forEach(animation => animation.cancel()); return; }
      hero.querySelectorAll("[data-services-backdrop]").forEach(backdrop => {
        loops.push(backdrop.animate([{ transform: "scale(1)" }, { transform: "scale(1.035)" }, { transform: "scale(1)" }], { duration: 24000, iterations: Infinity, easing: "ease-in-out" }));
      });
      sync();
    };
    if (!media.matches) {
      hero.querySelectorAll("[data-services-intro]").forEach((node, index) => entrances.push(node.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 750, delay: index * 65, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })));
      hero.querySelectorAll("[data-services-title]").forEach((word, index) => entrances.push(word.animate([{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 850, delay: 120 + index * 110, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })));
    }
    buildMotion();
    syncMotion.current = sync;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(hero);
    media.addEventListener("change", buildMotion);
    document.addEventListener("visibilitychange", sync);
    return () => {
      loops.forEach(animation => animation.cancel());
      entrances.forEach(animation => animation.cancel());
      observer.disconnect();
      media.removeEventListener("change", buildMotion);
      document.removeEventListener("visibilitychange", sync);
      syncMotion.current = null;
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        observer.unobserve(node);
        if (media.matches) return;
        const delay = Math.min(Number(node.dataset.servicesReveal) || 0, 3) * 75;
        const animation = node.animate([
          { opacity: 0.15, transform: "translateY(20px) scale(0.985)" },
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ], { duration: 650, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        animation.id = "services-section-reveal";
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => animations.delete(animation));
      });
    }, { rootMargin: "0px 0px -24px 0px", threshold: 0 });
    root.current.querySelectorAll("[data-services-reveal]").forEach(node => observer.observe(node));
    const reduceMotion = () => {
      if (media.matches) animations.forEach(animation => animation.cancel());
    };
    media.addEventListener("change", reduceMotion);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      media.removeEventListener("change", reduceMotion);
    };
  }, []);

  useEffect(() => {
    function followHash() {
      let hash;
      try { hash = decodeURIComponent(window.location.hash.slice(1)); }
      catch { return; }
      const service = services.find(item => `service-${item.key}` === hash);
      const outcome = outcomes.find(item => `chapter-${item.key}` === hash);
      if (service) setActiveService(service.key);
      if (outcome) setActiveOutcome(outcome.key);
    }
    const frame = requestAnimationFrame(followHash);
    window.addEventListener("hashchange", followHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", followHash); };
  }, []);

  return <main ref={root} data-services-page data-motion-paused={paused} className={`${body.className} relative isolate min-w-0 overflow-x-clip bg-[#f3f6f6] text-[#183d50]`}>
    <Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused(value => !value)} onSelectOutcome={setActiveOutcome} />
    <OutcomeExplorer displayClass={display.className} activeOutcome={activeOutcome} onSelectOutcome={setActiveOutcome} onSelectService={setActiveService} />
    <ServiceDirectory displayClass={display.className} activeService={activeService} onSelectService={setActiveService} />
    <DeliveryProcess displayClass={display.className} />
    <ContactCTA displayClass={display.className} />
  </main>;
}
