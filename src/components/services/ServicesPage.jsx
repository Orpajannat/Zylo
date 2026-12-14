"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Hero from "./Hero";
import ServiceChapter from "./ServiceChapter";
import ContactCTA from "./ContactCTA";
import { chapters, services } from "./servicesData";
import { containerClass, Eyebrow } from "./ServicesUI";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function ServicesPage() {
  const root = useRef(null);
  const syncMotion = useRef(null);
  const pausedRef = useRef(false);
  const scrollTween = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => { pausedRef.current = paused; syncMotion.current?.(); }, [paused]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);
    const page = root.current;
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    media.add({ all: "all", desktop: "(min-width: 1024px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const q = gsap.utils.selector(page);
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      if (conditions.reduced) return;

      const hero = page.querySelector("[data-sv-hero]");
      const groups = [];
      const addLoops = (owner, tweens) => groups.push({ owner, tweens, visible: false });
      gsap.from(hero.querySelectorAll("[data-sv-word]"), { yPercent: 115, rotationX: -30, opacity: 0, stagger: .1, duration: 1.15, ease: "power4.out" });
      gsap.from(hero.querySelectorAll("[data-sv-reveal]"), { y: 25, opacity: 0, stagger: .09, delay: .1, duration: .9, ease: "power3.out" });
      gsap.from("[data-sv-hero-art]", { y: 40, scale: .83, rotationY: -16, opacity: 0, transformPerspective: 1100, duration: 1.4, delay: .2, ease: "power3.out" });
      gsap.from("[data-sv-hero-draw]", { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.5, stagger: .08, delay: .4, ease: "power2.inOut" });
      addLoops(hero, [
        gsap.to("[data-sv-hero-float]", { y: (index) => (index % 2 ? 1 : -1) * (conditions.desktop ? 7 : 3), duration: 3.5, stagger: .2, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true }),
        gsap.to("[data-sv-orbit]", { rotation: 360, svgOrigin: "250 205", duration: 85, repeat: -1, ease: "none", paused: true }),
      ]);
      q("[data-sv-background]").forEach((background) => {
        const owner = background.closest("section");
        const routes = background.querySelectorAll("[data-sv-background-route]");
        const ambient = [gsap.to(background.querySelectorAll("[data-sv-background-stream]"), { strokeDashoffset: -240, duration: 26, repeat: -1, ease: "none", paused: true })];
        background.querySelectorAll("[data-sv-background-particle]").forEach((particle, index) => ambient.push(gsap.to(particle, { motionPath: { path: routes[index], align: routes[index], alignOrigin: [.5, .5] }, duration: 21 + index * 7, repeat: -1, ease: "none", paused: true })));
        addLoops(owner, ambient);
        if (conditions.desktop) gsap.fromTo(background.querySelector("[data-sv-background-motion]"), { yPercent: -2 }, { yPercent: 2, ease: "none", scrollTrigger: { trigger: owner, start: "top bottom", end: "bottom top", scrub: 1.5 } });
      });

      // Retain reveal triggers until context cleanup so media rebuilds cannot
      // remove earlier triggers while a later trigger is measuring its position.
      const directory = page.querySelector("[data-sv-directory]");
      gsap.from(directory.querySelectorAll("[data-sv-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: directory, start: "top 90%", toggleActions: "play none none none" } });
      page.querySelectorAll("[data-sv-chapter]").forEach((chapter) => {
        gsap.from(chapter.querySelectorAll("[data-sv-word]"), { yPercent: 115, opacity: 0, stagger: .07, duration: 1, ease: "power4.out", scrollTrigger: { trigger: chapter, start: "top 88%", toggleActions: "play none none none" } });
        gsap.from(chapter.querySelectorAll("[data-sv-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: chapter, start: "top 88%", toggleActions: "play none none none" } });
        gsap.fromTo(chapter.querySelector("[data-sv-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: chapter, start: "top 75%", end: "bottom 80%", scrub: 1 } });
      });
      page.querySelectorAll("[data-sv-card]").forEach((card) => {
        const reveal = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 94%", toggleActions: "play none none none" } });
        reveal.from(card, { y: 55, opacity: 0, rotationX: -7, transformPerspective: 1100, duration: .9, ease: "power3.out" }, 0);
        reveal.from(card.querySelectorAll("[data-sv-draw]"), { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.3, stagger: .06, ease: "power2.inOut" }, .15);
        const nodes = card.querySelectorAll("[data-sv-node]");
        const bars = card.querySelectorAll("[data-sv-bar]");
        if (nodes.length) reveal.from(nodes, { scale: 0, transformOrigin: "50% 50%", stagger: .08, duration: .7, ease: "back.out(1.7)" }, .35);
        if (bars.length) reveal.from(bars, { scaleY: 0, transformOrigin: "50% 100%", stagger: .09, duration: .8, ease: "power3.out" }, .2);
        addLoops(card, [
          gsap.to(card.querySelector("[data-sv-art-float]"), { y: conditions.desktop ? -6 : -2, duration: 3.7, yoyo: true, repeat: -1, ease: "sine.inOut", paused: true }),
          gsap.to(card.querySelector("[data-sv-spark]"), { motionPath: { path: card.querySelector("[data-sv-flow]"), align: card.querySelector("[data-sv-flow]"), alignOrigin: [.5, .5] }, duration: 4.5, repeat: -1, ease: "none", paused: true }),
        ]);
      });
      const cta = page.querySelector("[data-sv-cta]");
      gsap.from(cta.querySelectorAll("[data-sv-word]"), { yPercent: 115, opacity: 0, stagger: .06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: cta, start: "top 90%", toggleActions: "play none none none" } });
      gsap.from(cta.querySelectorAll("[data-sv-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: cta, start: "top 90%", toggleActions: "play none none none" } });
      const sync = () => groups.forEach((group) => group.tweens.forEach((tween) => tween.paused(document.hidden || pausedRef.current || !group.visible)));
      syncMotion.current = sync;
      const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => groups.filter((group) => group.owner === entry.target).forEach((group) => { group.visible = entry.isIntersecting; })); sync(); }, { rootMargin: "80px 0px" });
      new Set(groups.map((group) => group.owner)).forEach((owner) => observer.observe(owner));
      document.addEventListener("visibilitychange", sync);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); syncMotion.current = null; };
    }, page);
    document.fonts.ready.then(() => { if (!disposed) frame = requestAnimationFrame(() => ScrollTrigger.refresh()); });
    return () => { disposed = true; cancelAnimationFrame(frame); scrollTween.current?.kill(); media.revert(); syncMotion.current = null; };
  }, []);

  const jump = (event, id) => {
    const target = document.getElementById(id);
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    scrollTween.current?.kill();
    scrollTween.current = gsap.to(window, { scrollTo: { y: target, offsetY: (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24, autoKill: true }, duration: 1.2, ease: "power3.inOut", onComplete: () => target.focus({ preventScroll: true }) });
  };

  return <main ref={root} data-sv-page data-motion-paused={paused} className={`${body.className} relative isolate min-w-0 overflow-clip bg-sky-50 text-sky-950`}><Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused((previous) => !previous)} onJump={jump} /><section data-sv-directory id="service-directory" tabIndex={-1} aria-labelledby="service-directory-heading" className="relative scroll-mt-28 pt-8 pb-4 outline-none sm:pt-12"><div className={containerClass}><div data-sv-reveal><Eyebrow>Explore our capabilities</Eyebrow><h2 id="service-directory-heading" className={`${display.className} mt-5 text-[clamp(32px,4vw,56px)] leading-[1.06] font-medium tracking-[-.05em]`}>Find your next connection.</h2></div><nav data-sv-reveal aria-label="Explore service capabilities" className="mt-7 flex flex-wrap gap-2 sm:mt-9">{services.map((service) => <a key={service.key} href={`#service-${service.key}`} onClick={(event) => jump(event, `service-${service.key}`)} className="inline-flex min-h-11 items-center gap-3 rounded-full border border-sky-200 bg-white/75 px-4 py-2 text-xs font-medium text-sky-800 backdrop-blur-sm transition-colors hover:border-sky-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none">{service.title}<span className="text-sky-500" aria-hidden="true">↗</span></a>)}</nav></div></section>{chapters.map((chapter) => <ServiceChapter key={chapter.key} chapter={chapter} displayClass={display.className} />)}<ContactCTA displayClass={display.className} /></main>;
}
