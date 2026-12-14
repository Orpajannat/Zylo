"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

const values = [
  { title: "Client-Centric Excellence", lines: ["Client-Centric", "Excellence"], label: "Clients", echo: "CLIENTS", tag: "Clients at the center", key: "client", description: "We put our clients at the heart of everything we do, delivering solutions that truly address their unique business challenges and goals." },
  { title: "Innovation & Agility", lines: ["Innovation", "& Agility"], label: "Innovation", echo: "IDEAS", tag: "Always moving forward", key: "innovation", description: "We embrace cutting-edge technologies and methodologies to stay ahead of the curve and deliver future-ready solutions." },
  { title: "Integrity & Transparency", lines: ["Integrity", "& Transparency"], label: "Integrity", echo: "TRUST", tag: "Trust in every detail", key: "integrity", description: "We build lasting partnerships through honest communication, ethical practices, and transparent project delivery." },
  { title: "Collaborative Partnership", lines: ["Collaborative", "Partnership"], label: "Partnership", echo: "TOGETHER", tag: "Stronger, together", key: "partnership", description: "We work alongside our clients as trusted partners, combining our expertise with their domain knowledge for optimal outcomes." },
];

const containerClass = "mx-auto w-[calc(100%_-_40px)] max-w-[1440px] sm:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";

function ValueImage({ value, sizes }) {
  return <Image src={`/image/core-values/${value.key}-illustration.webp`} alt="" fill loading="eager" sizes={sizes} className="object-contain" />;
}

export default function OurCoreValues() {
  const root = useRef(null);
  const navigate = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const section = root.current;
    const stage = section.querySelector("[data-values-stage]");
    const cards = [...section.querySelectorAll("[data-card-motion]")];
    const copies = [...section.querySelectorAll("[data-values-copy]")];
    const buttons = [...section.querySelectorAll("[data-value-button]")];
    const echoes = [...section.querySelectorAll("[data-value-echo]")];
    const glows = [...section.querySelectorAll("[data-card-glow]")];
    const media = gsap.matchMedia();
    const header = document.querySelector("body > header");
    const headerHeight = () => Math.ceil(header?.getBoundingClientRect().height || 0);
    let disposed = false;
    let frame;
    let navigationTween;
    let active = -1;
    const updateHeader = () => section.style.setProperty("--values-header", `${headerHeight()}px`);
    const setActive = (index) => {
      if (active === index) return;
      active = index;
      section.dataset.activeValue = values[index].key;
      copies.forEach((copy, i) => { copy.inert = i !== index; copy.setAttribute("aria-hidden", String(i !== index)); });
      buttons.forEach((button, i) => { button.setAttribute("aria-pressed", String(i === index)); button.dataset.active = String(i === index); });
    };
    updateHeader();

    media.add({ all: "all", desktop: "(min-width: 1024px) and (min-height: 700px)", compact: "(max-height: 800px)", pointer: "(pointer: fine)", reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      updateHeader();
      const { desktop, pointer, reduced } = context.conditions;
      section.dataset.layout = desktop && !reduced ? "stage" : "flow";
      setActive(0);
      if (reduced) return () => { section.dataset.layout = "flow"; };

      gsap.from("[data-values-heading-word]", { yPercent: 115, rotationX: -65, transformOrigin: "50% 100%", opacity: 0, stagger: .1, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 88%", toggleActions: "play none none reverse" } });
      gsap.from("[data-values-intro]", { y: 28, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" } });

      if (!desktop) {
        section.querySelectorAll("[data-flow-card]").forEach((card) => {
          gsap.from(card, { y: 75, rotationX: 14, scale: .94, opacity: 0, transformPerspective: 1000, transformOrigin: "50% 90%", duration: 1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%", toggleActions: "play none none reverse" } });
          gsap.fromTo(card.querySelector("[data-flow-image]"), { yPercent: -5, scale: .95 }, { yPercent: 5, scale: 1.04, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 } });
        });
        return () => { section.dataset.layout = "flow"; };
      }

      const pose = (index, selected) => ({ y: index === selected ? -18 : 16, rotationY: index === selected ? 0 : (index - selected) * 8, rotationZ: index === selected ? 0 : (index < selected ? -3 : 3), scale: index === selected ? 1.06 : .92, opacity: index === selected ? 1 : .64 });
      cards.forEach((card, index) => gsap.set(card, { ...pose(index, 0), transformPerspective: 1100, transformOrigin: "50% 65%" }));
      gsap.set(copies, { autoAlpha: 0 });
      gsap.set(copies[0], { autoAlpha: 1 });
      gsap.set(echoes, { autoAlpha: 0, yPercent: 0 });
      gsap.set(echoes[0], { autoAlpha: 1 });
      gsap.set(glows, { autoAlpha: (index) => index === 0 ? 1 : 0 });
      gsap.from("[data-card-entry]", { y: 110, rotationX: -45, scale: .7, opacity: 0, stagger: .11, transformPerspective: 1000, duration: 1.25, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" } });

      const timeline = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      const changes = [];
      const centers = [.4];
      timeline.to({}, { duration: .9 });
      for (let selected = 1; selected < values.length; selected++) {
        const at = timeline.duration();
        cards.forEach((card, index) => timeline.to(card, { ...pose(index, selected), duration: 1.05 }, at));
        timeline.to(glows, { autoAlpha: (index) => index === selected ? 1 : 0, duration: .9 }, at);
        timeline.to(echoes[selected - 1], { yPercent: -55, autoAlpha: 0, scale: .92, duration: .65 }, at);
        timeline.fromTo(echoes[selected], { yPercent: 65, scale: 1.1, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, duration: .95 }, at + .1);
        timeline.to(copies[selected - 1].querySelectorAll("[data-copy-word]"), { yPercent: -115, rotationX: 55, opacity: 0, stagger: .035, duration: .45 }, at);
        timeline.to(copies[selected - 1], { autoAlpha: 0, duration: .25 }, at + .2);
        timeline.set(copies[selected], { autoAlpha: 1 }, at + .4);
        timeline.fromTo(copies[selected].querySelectorAll("[data-copy-word]"), { yPercent: 115, rotationX: -55, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, stagger: .075, duration: .7, ease: "power3.out" }, at + .4);
        timeline.fromTo(copies[selected].querySelectorAll("[data-copy-detail]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .65 }, at + .55);
        changes.push(at + .42);
        timeline.to({}, { duration: .9 });
        centers.push(timeline.duration() - .4);
      }
      timeline.to("[data-values-orbit]", { rotation: 210, svgOrigin: "800 170", duration: timeline.duration(), ease: "none" }, 0);
      timeline.fromTo("[data-values-progress]", { scaleX: 0 }, { scaleX: 1, duration: timeline.duration(), ease: "none" }, 0);
      timeline.eventCallback("onUpdate", () => setActive(changes.filter((time) => timeline.time() >= time).length));
      const stops = centers.map((time) => time / timeline.duration());
      const trigger = ScrollTrigger.create({ id: "core-values-scroll", refreshPriority: -1, trigger: stage, pin: true, start: () => `top top+=${headerHeight()}`, end: () => `+=${window.innerHeight * 3.8}`, animation: timeline, scrub: .85, invalidateOnRefresh: true, anticipatePin: 1 });
      navigate.current = (index) => {
        navigationTween?.kill();
        navigationTween = gsap.to(window, { scrollTo: { y: trigger.start + (trigger.end - trigger.start) * stops[index], autoKill: true }, duration: 1, ease: "power3.inOut" });
      };

      const listeners = [];
      if (pointer) section.querySelectorAll("[data-card-tilt]").forEach((tilt) => {
        const rotateX = gsap.quickTo(tilt, "rotationX", { duration: .5, ease: "power3.out" });
        const rotateY = gsap.quickTo(tilt, "rotationY", { duration: .5, ease: "power3.out" });
        gsap.set(tilt, { transformPerspective: 850 });
        const move = (event) => { const box = tilt.getBoundingClientRect(); rotateX((.5 - (event.clientY - box.top) / box.height) * 12); rotateY(((event.clientX - box.left) / box.width - .5) * 15); };
        const leave = () => { rotateX(0); rotateY(0); };
        tilt.addEventListener("pointermove", move);
        tilt.addEventListener("pointerleave", leave);
        listeners.push(() => { tilt.removeEventListener("pointermove", move); tilt.removeEventListener("pointerleave", leave); });
      });
      return () => { listeners.forEach((cleanup) => cleanup()); navigationTween?.kill(); navigate.current = null; section.dataset.layout = "flow"; setActive(0); };
    }, section);

    const refresh = () => { updateHeader(); cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); }); };
    const observer = new ResizeObserver(refresh);
    if (header) observer.observe(header);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); navigationTween?.kill(); media.revert(); };
  }, []);

  return (
    <section ref={root} id="core-values" aria-labelledby="core-values-heading" data-layout="flow" className="group/values relative scroll-mt-24 bg-[#f5fbff] font-sans text-sky-950">
      <div data-values-stage className="relative isolate flex flex-col overflow-hidden group-data-[layout=stage]/values:h-[calc(100svh_-_var(--values-header,80px))]">
        <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_35%,white_15%,#e0f2fe80_55%,#f5fbff_80%)]" aria-hidden="true" />
        <div className={`${containerClass} grid shrink-0 items-end gap-5 pt-10 pb-7 sm:pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 group-data-[layout=stage]/values:pt-6 group-data-[layout=stage]/values:pb-3`}>
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[9px] font-semibold tracking-[.18em] text-sky-600 uppercase"><span className="h-px w-6 bg-sky-400" />What drives us</p>
            <h2 id="core-values-heading" aria-label="Our Core Values" className="text-[clamp(35px,4.1vw,64px)] leading-[1.02] font-medium tracking-[-.055em]">{["Our", "Core", "Values"].map((word, index) => <span key={word} className="mr-[.23em] inline-block overflow-hidden pb-[.08em] align-bottom last:mr-0"><span data-values-heading-word className={`inline-block ${index === 2 ? "text-sky-500" : ""}`}>{word}</span></span>)}</h2>
          </div>
          <p data-values-intro className="max-w-[440px] text-[13px] leading-[1.85] text-[#52758b] lg:justify-self-end">The principles that guide our work and define our relationships with clients and partners</p>
        </div>

        <div className="relative hidden min-h-0 flex-1 flex-col group-data-[layout=stage]/values:flex">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-x-0 top-[4%] grid text-center text-[clamp(100px,14vw,230px)] leading-none font-semibold tracking-[-.08em] text-sky-100/80">{values.map((value, index) => <span key={value.key} data-value-echo className={`col-start-1 row-start-1 ${index ? "invisible opacity-0" : ""}`}>{value.echo}</span>)}</div>
            <svg viewBox="0 0 1600 340" className="absolute inset-x-0 top-[5%] h-[65%] w-full overflow-visible" fill="none"><g data-values-orbit><ellipse cx="800" cy="170" rx="650" ry="145" stroke="#7dd3fc" strokeOpacity=".4" strokeDasharray="3 12" /><circle cx="1450" cy="170" r="5" fill="#38bdf8" /><circle cx="150" cy="170" r="3" fill="#7dd3fc" /></g></svg>
          </div>

          <div data-values-gallery className={`${containerClass} grid min-h-0 flex-1 grid-cols-4 items-center gap-5 py-9 [perspective:1200px] xl:gap-8`}>
            {values.map((value, index) => (
              <div key={value.key} data-card-entry className="relative h-full max-h-[310px] min-h-0">
                <div data-card-motion className="relative h-full [transform-style:preserve-3d]">
                  <div data-card-glow className="pointer-events-none absolute -inset-3 rounded-[36px] bg-sky-300/35 blur-xl" aria-hidden="true" />
                  <div data-card-tilt className="h-full">
                    <button data-value-button data-active={index === 0 ? "true" : "false"} type="button" aria-label={value.title} aria-pressed={index === 0} aria-controls={`core-value-${value.key}`} onClick={() => navigate.current?.(index)} className="relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[26px] border border-sky-100 bg-white p-2.5 shadow-[0_16px_40px_-20px_#0369a150] outline-offset-4 transition-colors hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-sky-500 data-[active=true]:border-sky-300 motion-reduce:transition-none">
                      <span className="relative block min-h-0 w-full flex-1 overflow-hidden rounded-[18px] bg-[#f6fbff]"><ValueImage value={value} sizes="(min-width:1536px) 320px, 25vw" /></span>
                      <span className="flex min-h-11 w-full shrink-0 items-center justify-between gap-2 px-2 pt-2 text-xs font-medium text-sky-900 xl:text-sm">{value.label}<svg className="size-3.5 text-sky-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" /></svg></span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div data-values-spotlight className={`${containerClass} relative grid shrink-0 border-t border-sky-200/70 pt-5 pb-6`}>
            {values.map((value, index) => (
              <article key={value.key} id={`core-value-${value.key}`} data-values-copy aria-hidden={index !== 0} inert={index !== 0} className={`col-start-1 row-start-1 grid min-w-0 grid-cols-[1fr_1fr] items-center gap-14 ${index ? "invisible opacity-0" : ""}`}>
                <h3 aria-label={value.title} className="text-[clamp(28px,3.1vw,48px)] leading-[1.04] font-medium tracking-[-.045em]">{value.lines.map((line, lineIndex) => <span key={line} className={`block overflow-hidden pb-[.1em] ${lineIndex ? "text-sky-500" : ""}`}>{line.split(" ").map((word, wordIndex) => <span key={`${word}-${wordIndex}`} className="mr-[.22em] inline-block overflow-hidden align-bottom last:mr-0"><span data-copy-word className="inline-block">{word}</span></span>)}</span>)}</h3>
                <div className="min-w-0"><p data-copy-detail className="mb-3 text-[9px] font-semibold tracking-[.15em] text-sky-600 uppercase">{value.tag}</p><p data-copy-detail className="max-w-[560px] text-[13px] leading-[1.85] text-[#52758b] xl:text-[15px]">{value.description}</p></div>
              </article>
            ))}
          </div>
          <div className={`${containerClass} flex shrink-0 items-center justify-between gap-5 pb-5 text-[9px] text-[#7294a8]`}><p className="flex items-center gap-2">Scroll to discover<span className="text-sky-500" aria-hidden="true">↓</span></p><div className="h-px max-w-[180px] flex-1 overflow-hidden bg-sky-100" aria-hidden="true"><div data-values-progress className="h-full origin-left bg-sky-400" /></div><span>Principles. Put into practice.</span></div>
        </div>

        <div className={`${containerClass} grid gap-6 pb-12 sm:grid-cols-2 group-data-[layout=stage]/values:hidden`}>
          {values.map((value) => <article key={value.key} data-flow-card className="overflow-hidden rounded-[28px] border border-sky-100 bg-white shadow-[0_18px_45px_-30px_#0369a140] [perspective:1000px]"><div className="relative aspect-[1.25] overflow-hidden bg-[#f4faff]"><div data-flow-image className="absolute inset-0"><ValueImage value={value} sizes="(min-width:640px) 50vw, 100vw" /></div></div><div className="px-6 pt-5 pb-7"><p className="mb-3 text-[9px] font-semibold tracking-[.15em] text-sky-600 uppercase">{value.tag}</p><h3 className="text-[clamp(25px,3.5vw,36px)] leading-[1.1] font-medium tracking-[-.04em]">{value.title}</h3><p className="mt-4 text-[13px] leading-[1.85] text-[#52758b]">{value.description}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}
