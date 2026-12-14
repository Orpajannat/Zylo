"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Background from "./Background";
import Hero from "./Hero";
import PartnerDirectory from "./PartnerDirectory";
import WhyPartner from "./WhyPartner";
import ContactCTA from "./ContactCTA";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function OurPartnersPage() {
  const root = useRef(null);
  const syncMotion = useRef(null);
  const pausedRef = useRef(false);
  const scrollTween = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    syncMotion.current?.();
  }, [paused]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);
    const page = root.current;
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    media.add({ all: "all", desktop: "(min-width: 1024px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      if (conditions.reduced) return;
      const q = gsap.utils.selector(page);
      const hero = page.querySelector("[data-op-hero]");
      const groups = [];
      const addLoops = (owner, tweens) => groups.push({ owner, tweens, visible: false });
      gsap.from(hero.querySelectorAll("[data-op-word]"), { yPercent: 115, opacity: 0, rotationX: -30, stagger: .1, duration: 1.2, ease: "power4.out" });
      gsap.from(hero.querySelectorAll("[data-op-reveal]"), { opacity: 0, y: 25, stagger: .09, delay: .1, duration: .9, ease: "power3.out" });
      gsap.from("[data-op-hero-visual]", { y: 50, scale: .83, opacity: 0, rotationY: -18, transformPerspective: 1100, duration: 1.35, delay: .2, ease: "power3.out" });
      gsap.from("[data-op-connection]", { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.8, delay: .4, ease: "power2.inOut" });
      addLoops(hero, [
        gsap.to("[data-op-logo-float]", { y: (index) => index % 2 ? (conditions.desktop ? 8 : 3) : (conditions.desktop ? -8 : -3), duration: 3.4, stagger: .25, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true }),
        gsap.to("[data-op-orbit]", { rotation: 360, svgOrigin: "230 210", duration: 80, ease: "none", repeat: -1, paused: true }),
      ]);
      const routes = q("[data-op-route]");
      const ambient = [gsap.to("[data-op-stream]", { strokeDashoffset: -240, duration: 25, repeat: -1, ease: "none", paused: true })];
      q("[data-op-particle]").forEach((particle, index) => ambient.push(gsap.to(particle, { motionPath: { path: routes[index], align: routes[index], alignOrigin: [.5, .5] }, duration: 21 + index * 6, repeat: -1, ease: "none", paused: true })));
      addLoops(page, ambient);
      if (conditions.desktop) gsap.fromTo("[data-op-photo]", { scale: 1, yPercent: -2 }, { scale: 1.04, yPercent: 2, ease: "none", scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: 1.5 } });

      const directory = page.querySelector("[data-op-directory]");
      gsap.from(directory.querySelectorAll("[data-op-reveal]"), { y: 30, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: directory, start: "top 90%", once: true } });
      const why = page.querySelector("[data-op-why]");
      gsap.from(why.querySelectorAll("[data-op-word]"), { yPercent: 115, opacity: 0, stagger: .07, duration: 1, ease: "power4.out", scrollTrigger: { trigger: why, start: "top 85%", once: true } });
      gsap.from(why.querySelectorAll("[data-op-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: why, start: "top 85%", once: true } });
      gsap.from(why.querySelectorAll("[data-op-benefit]"), { y: 40, opacity: 0, stagger: .09, duration: .85, ease: "power3.out", scrollTrigger: { trigger: why, start: "top 82%", once: true } });
      gsap.fromTo("[data-op-rule]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: why, start: "top 85%", end: "top 35%", scrub: 1 } });
      const cta = page.querySelector("[data-op-cta]");
      gsap.from(cta.querySelectorAll("[data-op-word]"), { yPercent: 115, opacity: 0, stagger: .06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: cta, start: "top 90%", once: true } });
      gsap.from(cta.querySelectorAll("[data-op-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: cta, start: "top 90%", once: true } });

      const sync = () => groups.forEach((group) => group.tweens.forEach((tween) => tween.paused(document.hidden || pausedRef.current || !group.visible)));
      syncMotion.current = sync;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => groups.filter((group) => group.owner === entry.target).forEach((group) => { group.visible = entry.isIntersecting; }));
        sync();
      }, { rootMargin: "80px 0px" });
      new Set(groups.map((group) => group.owner)).forEach((owner) => observer.observe(owner));
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); syncMotion.current = null; };
    }, page);
    document.fonts.ready.then(() => {
      if (disposed) return;
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => { disposed = true; cancelAnimationFrame(frame); scrollTween.current?.kill(); media.revert(); syncMotion.current = null; };
  }, []);

  const jump = (event, id) => {
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    scrollTween.current?.kill();
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY: (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24, autoKill: true }, duration: 1.2, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-op-page data-motion-paused={paused} className={`${body.className} relative isolate min-w-0 overflow-clip bg-sky-50 text-sky-950`}><Background /><Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused((previous) => !previous)} onJump={jump} /><PartnerDirectory displayClass={display.className} /><WhyPartner displayClass={display.className} /><ContactCTA displayClass={display.className} /></main>;
}
