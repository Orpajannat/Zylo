"use client";

import { useCallback, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

export function useReducedMotion() {
  const subscribe = useCallback((callback) => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }, []);
  return useSyncExternalStore(subscribe, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}

export function useContactScroll() {
  const scrollState = useRef({ tween: null });
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);
    const state = scrollState.current;
    return () => state.tween?.kill();
  }, []);
  return (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    scrollState.current.tween?.kill();
    scrollState.current.tween = gsap.to(window, {
      scrollTo: { y: target, offsetY: Math.ceil(document.querySelector("body > header")?.getBoundingClientRect().height || 0) + 24, autoKill: true },
      duration: reduced ? 0 : 1.25, ease: "power2.inOut",
      onComplete: () => (target.querySelector("input") || target).focus({ preventScroll: true }),
    });
  };
}

export default function ContactMotion({ as: Tag = "section", children, ...props }) {
  const root = useRef(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reduced) return;
    const el = root.current;
    let visible = false;
    let loops = [];
    const sync = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
    const context = gsap.context(() => {
      gsap.utils.toArray("[data-contact-reveal]").forEach((node) => {
        gsap.from(node, { opacity: 0, y: 42, scale: 0.98, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 92%", toggleActions: "play none none reverse" } });
      });
      gsap.utils.toArray("[data-contact-word]").forEach((node, i) => {
        gsap.from(node, { opacity: 0, y: 42, rotationX: -18, transformOrigin: "50% 100%", duration: 1.05, delay: i * 0.12, ease: "power3.out", scrollTrigger: { trigger: node.parentElement, start: "top 90%", toggleActions: "play none none reverse" } });
      });
      gsap.utils.toArray("[data-contact-parallax]").forEach((node) => {
        gsap.fromTo(node, { y: -55, rotation: -15, scale: 0.92 }, { y: 55, rotation: 15, scale: 1.08, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.1 } });
      });
      gsap.utils.toArray("[data-contact-progress]").forEach((node) => {
        gsap.fromTo(node, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: 0.9 } });
      });
      const floaters = el.querySelectorAll("[data-contact-float]");
      if (floaters.length) loops.push(gsap.to(floaters, { y: -13, duration: 2.6, stagger: 0.4, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }));
      el.querySelectorAll("[data-contact-spin]").forEach((node) => loops.push(gsap.to(node, { rotation: 360, svgOrigin: node.getAttribute("data-origin"), duration: 18, repeat: -1, ease: "none", paused: true })));
      const dashes = el.querySelectorAll("[data-contact-dash]");
      if (dashes.length) loops.push(gsap.to(dashes, { strokeDashoffset: -32, duration: 2.6, repeat: -1, ease: "none", paused: true }));
      const pulses = el.querySelectorAll("[data-contact-pulse]");
      if (pulses.length) loops.push(gsap.to(pulses, { opacity: 0.35, duration: 1.5, stagger: 0.2, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }));
    }, el);
    const cards = [...el.querySelectorAll("[data-contact-hover]")];
    context.add("lift", (event) => {
      if (event.pointerType === "touch") return;
      gsap.to(event.currentTarget, { y: -6, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    });
    context.add("settle", (event) => gsap.to(event.currentTarget, { y: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" }));
    cards.forEach((card) => { card.addEventListener("pointerenter", context.lift); card.addEventListener("pointerleave", context.settle); });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cards.forEach((card) => { card.removeEventListener("pointerenter", context.lift); card.removeEventListener("pointerleave", context.settle); });
      observer.disconnect(); document.removeEventListener("visibilitychange", sync); context.revert();
    };
  }, [reduced]);
  return <Tag ref={root} {...props}>{children}</Tag>;
}
