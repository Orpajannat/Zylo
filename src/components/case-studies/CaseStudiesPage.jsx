"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Background from "./Background";
import Hero from "./Hero";
import StudySection from "./StudySection";
import ContactCTA from "./ContactCTA";
import { caseStudies } from "./caseStudies";
import { containerClass, Eyebrow } from "./CaseStudiesUI";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

export default function CaseStudiesPage() {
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
    const header = document.querySelector("body > header");
    const media = gsap.matchMedia();
    let disposed = false;
    let frame;
    const headerHeight = () => Math.ceil(header?.getBoundingClientRect().height || 0);

    media.add({ all: "all", desktop: "(min-width: 1024px)", pointer: "(hover: hover) and (pointer: fine)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      page.dataset.motion = conditions.reduced ? "reduced" : "animated";
      if (conditions.reduced) return;
      const q = gsap.utils.selector(page);
      const groups = [];
      const listeners = [];
      const amplitude = conditions.desktop ? 9 : 3;
      const addLoops = (owner, tweens) => groups.push({ owner, tweens, visible: false });
      const hero = page.querySelector("[data-cs-hero]");

      gsap.from(hero.querySelectorAll("[data-cs-word]"), { yPercent: 115, rotationX: -35, opacity: 0, stagger: .075, duration: 1.15, ease: "power4.out" });
      gsap.from(hero.querySelectorAll("[data-cs-reveal]"), { y: 28, opacity: 0, stagger: .09, delay: .1, duration: .9, ease: "power3.out" });
      gsap.from("[data-cs-hero-art]", { scale: .78, rotationY: -20, opacity: 0, transformPerspective: 1100, duration: 1.5, delay: .25, ease: "power3.out" });
      gsap.from("[data-cs-hero-wire]", { strokeDasharray: 1, strokeDashoffset: 1, stagger: .12, duration: 1.6, delay: .5, ease: "power2.inOut" });
      addLoops(hero, [
        gsap.to(hero.querySelectorAll("[data-cs-float]"), { y: (index) => index % 2 ? amplitude : -amplitude, duration: 3.2, stagger: .3, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
        gsap.to("[data-cs-orbit]", { rotation: 360, svgOrigin: "250 220", duration: 80, ease: "none", repeat: -1, paused: true }),
      ]);

      const ambient = [gsap.to("[data-cs-stream]", { strokeDashoffset: -240, duration: 24, ease: "none", repeat: -1, paused: true })];
      const routes = q("[data-cs-stream-route]");
      q("[data-cs-particle]").forEach((particle, index) => {
        ambient.push(gsap.to(particle, { motionPath: { path: routes[index], align: routes[index], alignOrigin: [.5, .5] }, duration: 19 + index * 5, ease: "none", repeat: -1, paused: true }));
      });
      addLoops(page, ambient);

      if (conditions.desktop) {
        gsap.fromTo("[data-cs-backdrop-photo]", { yPercent: -2, scale: 1 }, { yPercent: 2, scale: 1.04, ease: "none", scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: 1.5 } });
      }

      page.querySelectorAll("[data-cs-study]").forEach((section) => {
        const visual = section.querySelector("[data-cs-visual]");
        const reveal = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 85%", once: true } });
        reveal.from(section.querySelectorAll("[data-cs-word]"), { yPercent: 115, rotationX: -25, opacity: 0, stagger: .045, duration: .85, ease: "power4.out" }, 0);
        reveal.from(section.querySelectorAll("[data-cs-copy]"), { y: 25, opacity: 0, stagger: .085, duration: .8, ease: "power3.out" }, .1);
        reveal.from(visual, { y: 65, opacity: 0, scale: .9, rotationY: conditions.desktop ? -14 : 0, transformPerspective: 1200, duration: 1.1, ease: "power3.out" }, .1);
        gsap.fromTo(section.querySelector("[data-cs-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 75%", end: "bottom 75%", scrub: 1 } });
        if (conditions.desktop) gsap.fromTo(visual, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.2 } });
        addLoops(section, [
          gsap.to(section.querySelector("[data-cs-dashboard-float]"), { y: -amplitude, rotationZ: conditions.desktop ? -.35 : 0, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
          gsap.to(section.querySelector("[data-cs-signal]"), { y: amplitude / 2, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
          gsap.to(section.querySelector("[data-cs-pulse]"), { opacity: .45, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }),
        ]);

        if (conditions.desktop && conditions.pointer) {
          const tilt = section.querySelector("[data-cs-tilt]");
          gsap.set(tilt, { transformPerspective: 1400, transformOrigin: "50% 50%" });
          const xTo = gsap.quickTo(tilt, "rotationX", { duration: .65, ease: "power3.out" });
          const yTo = gsap.quickTo(tilt, "rotationY", { duration: .65, ease: "power3.out" });
          const move = (event) => {
            if (pausedRef.current) return;
            const bounds = visual.getBoundingClientRect();
            xTo(-(event.clientY - bounds.top - bounds.height / 2) / bounds.height * 5);
            yTo((event.clientX - bounds.left - bounds.width / 2) / bounds.width * 5);
          };
          const leave = () => { xTo(0); yTo(0); };
          visual.addEventListener("pointermove", move);
          visual.addEventListener("pointerleave", leave);
          listeners.push(() => { visual.removeEventListener("pointermove", move); visual.removeEventListener("pointerleave", leave); });
        }
      });

      const intro = page.querySelector("[data-cs-work-intro]");
      gsap.from(intro.querySelectorAll("[data-cs-reveal]"), { y: 30, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: intro, start: "top 90%", once: true } });
      const cta = page.querySelector("[data-cs-cta]");
      gsap.from(cta.querySelectorAll("[data-cs-word]"), { yPercent: 115, opacity: 0, stagger: .045, duration: 1, ease: "power4.out", scrollTrigger: { trigger: cta, start: "top 90%", once: true } });
      gsap.from(cta.querySelectorAll("[data-cs-reveal]"), { y: 25, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: cta, start: "top 90%", once: true } });

      const sync = () => {
        const stopped = document.hidden || pausedRef.current;
        groups.forEach((group) => group.tweens.forEach((tween) => tween.paused(stopped || !group.visible)));
      };
      syncMotion.current = sync;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => groups.filter((group) => group.owner === entry.target).forEach((group) => { group.visible = entry.isIntersecting; }));
        sync();
      }, { rootMargin: "80px 0px" });
      new Set(groups.map((group) => group.owner)).forEach((owner) => observer.observe(owner));
      document.addEventListener("visibilitychange", sync);
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", sync);
        listeners.forEach((remove) => remove());
        syncMotion.current = null;
      };
    }, page);

    const refresh = () => {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { page.style.setProperty("--case-header", `${headerHeight()}px`); ScrollTrigger.refresh(); });
    };
    const observer = new ResizeObserver(refresh);
    if (header) observer.observe(header);
    document.fonts.ready.then(refresh);
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); scrollTween.current?.kill(); media.revert(); syncMotion.current = null; };
  }, []);

  const jump = (event, id) => {
    const destination = document.getElementById(id);
    if (!destination || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    scrollTween.current?.kill();
    scrollTween.current = gsap.to(window, { scrollTo: { y: destination, offsetY: (document.querySelector("body > header")?.getBoundingClientRect().height || 80) + 24, autoKill: true }, duration: 1.2, ease: "power3.inOut", onComplete: () => destination.focus({ preventScroll: true }) });
  };

  return (
    <main ref={root} data-cs-page data-motion-paused={paused} className={`${body.className} relative isolate min-w-0 overflow-clip bg-sky-50 text-sky-950`}>
      <Background />
      <Hero displayClass={display.className} paused={paused} onToggleMotion={() => setPaused((previous) => !previous)} onJump={jump} />
      <section id="selected-work" data-cs-work-intro tabIndex={-1} aria-labelledby="selected-work-heading" className="relative scroll-mt-28 pt-3 pb-5 outline-none sm:pb-8">
        <div className={containerClass}>
          <div data-cs-reveal className="flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>Inside the work</Eyebrow><h2 id="selected-work-heading" className={`${display.className} mt-4 text-[clamp(32px,3.2vw,48px)] leading-tight font-medium tracking-[-.045em]`}>Different challenges.<br /><span className="text-sky-600">A clearer way forward.</span></h2></div><p className="max-w-[340px] text-sm leading-relaxed text-sky-950/65">Explore the business challenge, the connected approach, and what changed.</p></div>
          <nav data-cs-reveal aria-label="Explore case studies" className="mt-7 flex flex-wrap gap-2 sm:mt-9">{caseStudies.map((study) => <a key={study.key} href={`#case-${study.key}`} onClick={(event) => jump(event, `case-${study.key}`)} className="inline-flex min-h-11 items-center gap-3 rounded-full border border-sky-200 bg-white/65 px-4 py-2 text-xs font-medium text-sky-800 backdrop-blur-sm transition-colors hover:border-sky-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none">{study.label}<span className="text-sky-500" aria-hidden="true">↗</span></a>)}</nav>
        </div>
      </section>
      {caseStudies.map((study, index) => <StudySection key={study.key} study={study} index={index} displayClass={display.className} />)}
      <ContactCTA displayClass={display.className} />
    </main>
  );
}
