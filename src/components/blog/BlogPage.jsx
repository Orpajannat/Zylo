"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import styles from "./BlogPage.module.css";
import Hero from "./Hero";
import ArticleLibrary from "./ArticleLibrary";
import ContactCTA from "./ContactCTA";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function BlogPage() {
  const root = useRef(null);
  const syncMotion = useRef(null);
  const pausedRef = useRef(false);
  const scrollTween = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => { pausedRef.current = paused; syncMotion.current?.(); }, [paused]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const page = root.current;
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    media.add({ all: "all", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      if (conditions.reduced) return;
      const hero = page.querySelector("[data-bl-hero]");
      const groups = [];
      const addLoops = (owner, tweens) => groups.push({ owner, tweens, visible: false });
      gsap.from(hero.querySelectorAll("[data-bl-word]"), { yPercent: 110, opacity: 0, stagger: .08, duration: 1, ease: "power4.out" });
      gsap.from(hero.querySelectorAll("[data-bl-reveal]"), { y: 25, opacity: 0, stagger: .09, delay: .1, duration: .9, ease: "power3.out" });
      gsap.from("[data-bl-feature]", { y: 26, opacity: 0, duration: 1, delay: .2, ease: "power3.out" });
      addLoops(hero, [gsap.to(hero.querySelector("[data-bl-pulse]"), { opacity: .4, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true })]);
      const library = page.querySelector("[data-bl-library]");
      gsap.from(library.querySelectorAll("[data-bl-reveal]"), { y: 30, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: library, start: "top 90%", toggleActions: "play none none none" } });
      const cta = page.querySelector("[data-bl-cta]");
      gsap.from(cta.querySelectorAll("[data-bl-word]"), { yPercent: 115, opacity: 0, stagger: .06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: cta, start: "top 90%", toggleActions: "play none none none" } });
      gsap.from(cta.querySelectorAll("[data-bl-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: cta, start: "top 90%", toggleActions: "play none none none" } });
      const sync = () => groups.forEach((group) => group.tweens.forEach((tween) => tween.paused(document.hidden || pausedRef.current || !group.visible)));
      syncMotion.current = sync;
      const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => groups.filter((group) => group.owner === entry.target).forEach((group) => { group.visible = entry.isIntersecting; })); sync(); }, { rootMargin: "80px 0px" });
      new Set(groups.map((group) => group.owner)).forEach((owner) => observer.observe(owner));
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); syncMotion.current = null; };
    }, page);
    const refresh = () => {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
    };
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(page);
    document.fonts.ready.then(refresh);
    return () => { disposed = true; resizeObserver.disconnect(); cancelAnimationFrame(frame); scrollTween.current?.kill(); media.revert(); syncMotion.current = null; };
  }, []);

  const jump = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    scrollTween.current?.kill();
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY: (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24, autoKill: true }, duration: 1.2, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-bl-page data-motion-paused={paused} className={`${styles.page} ${body.className} relative isolate min-w-0 overflow-clip bg-white text-slate-900`}><Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused((previous) => !previous)} onJump={jump} /><ArticleLibrary displayClass={display.className} /><ContactCTA displayClass={display.className} /></main>;
}
