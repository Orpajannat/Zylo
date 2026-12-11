"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fb-display" });
const body = Inter({ subsets: ["latin"], variable: "--fb-body" });

// Reviews and reported results supplied in the design reference.
const REVIEWS = [
  {
    name: "David Thompson",
    initials: "DT",
    role: "CEO",
    company: "Manufacturing Solutions Ltd",
    industry: "Manufacturing",
    quote: "Zylo’s big data solutions revolutionized our production processes. Real-time monitoring and predictive maintenance have reduced our downtime by 60%. The ROI has been phenomenal.",
    result: "60%",
    outcome: "reduction in downtime",
  },
  {
    name: "Michael Chen",
    initials: "MC",
    role: "Director of Operations",
    company: "MediCare Plus Healthcare",
    industry: "Healthcare",
    quote: "The Odoo ERP implementation was flawless. Zylo understood our complex healthcare workflows and delivered a solution that improved our efficiency by 45%. Highly recommend their services to any healthcare organization.",
    result: "45%",
    outcome: "improvement in efficiency",
  },
  {
    name: "Emily Rodriguez",
    initials: "ER",
    role: "VP of Analytics",
    company: "RetailMax",
    industry: "Retail",
    quote: "Working with Zylo on our business intelligence platform was a game-changer. The insights we now have into customer behavior have directly increased our revenue by 30%. Outstanding work!",
    result: "30%",
    outcome: "increase in revenue",
  },
];

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function motionSnapshot() { return window.matchMedia(MOTION_QUERY).matches; }
function serverMotionSnapshot() { return false; }

function Arrow({ back = false, className = "size-4" }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M15 10H5m5-5-5 5 5 5" : "M5 10h10m-5-5 5 5-5 5"} />
    </svg>
  );
}

function QuoteMark({ className = "size-9" }) {
  return (
    <svg className={className} viewBox="0 0 40 32" fill="currentColor" aria-hidden="true">
      <path d="M0 3a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v11c0 10-5 16-15 18v-7c5-1 7-4 7-8H3a3 3 0 0 1-3-3V3Zm23 0a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v11c0 10-5 16-15 18v-7c5-1 7-4 7-8h-6a3 3 0 0 1-3-3V3Z" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="inline-flex shrink-0 gap-1 text-[#FFBE52]" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className="size-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m10 1.4 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.5 7.6l5.9-.9L10 1.4Z" /></svg>
      ))}
    </span>
  );
}

export default function Feedback() {
  const root = useRef(null);
  const card = useRef(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const active = useRef(0);
  const swipe = useRef(null);
  const playback = useRef({ timer: null, loops: [], allowed: true, visible: false, sectionVisible: false, hover: false, focus: false });
  const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);

  const activate = useCallback((index) => {
    const next = ((index % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;
    if (active.current === next) return;
    active.current = next;
    setActiveIndex(next);
  }, []);

  const syncPlayback = useCallback(() => {
    const state = playback.current;
    const play = state.allowed && state.visible && !state.hover && !state.focus && !document.hidden;
    if (play && state.timer?.progress() === 1) state.timer.restart();
    else state.timer?.paused(!play);
    state.loops.forEach((loop) => loop.paused(!state.sectionVisible || document.hidden));
  }, []);

  const select = (index) => {
    playback.current.allowed = false;
    syncPlayback();
    setIsPlaying(false);
    activate(index);
  };

  const togglePlayback = () => {
    const next = !isPlaying;
    playback.current.allowed = next && !reduced && !popupOpen;
    setIsPlaying(next);
    syncPlayback();
  };

  const openReview = (event) => {
    playback.current.allowed = false;
    syncPlayback();
    setIsPlaying(false);
    opener.current = event.currentTarget;
    setPopupOpen(true);
  };

  useLayoutEffect(() => {
    const el = root.current;
    const panels = [...el.querySelectorAll(".fb-review-panel")];
    const impacts = [...el.querySelectorAll(".fb-impact-panel")];
    const animations = [
      gsap.to(panels.filter((_, i) => i !== activeIndex), { autoAlpha: 0, x: reduced ? 0 : -12, duration: reduced ? 0 : 0.25, overwrite: true }),
      gsap.fromTo(panels[activeIndex], { autoAlpha: reduced ? 1 : 0, x: reduced ? 0 : 18 }, { autoAlpha: 1, x: 0, duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.06, ease: "power3.out", overwrite: true }),
      gsap.to(impacts.filter((_, i) => i !== activeIndex), { autoAlpha: 0, y: reduced ? 0 : -8, duration: reduced ? 0 : 0.2, overwrite: true }),
      gsap.fromTo(impacts[activeIndex], { autoAlpha: reduced ? 1 : 0, y: reduced ? 0 : 10 }, { autoAlpha: 1, y: 0, duration: reduced ? 0 : 0.55, ease: "power2.out", overwrite: true }),
    ];
    return () => animations.forEach((animation) => animation.kill());
  }, [activeIndex, reduced]);

  useEffect(() => {
    const state = playback.current;
    if (reduced) {
      gsap.set(root.current.querySelector(".fb-progress"), { scaleX: 0 });
      return;
    }
    const timer = gsap.fromTo(root.current.querySelector(".fb-progress"), { scaleX: 0 }, {
      scaleX: 1, duration: 9, ease: "none", paused: true,
      onComplete: () => {
        if (state.allowed && state.visible && !document.hidden) activate(active.current + 1);
      },
    });
    state.timer = timer;
    syncPlayback();
    return () => {
      timer.kill();
      if (state.timer === timer) state.timer = null;
    };
  }, [activeIndex, reduced, activate, syncPlayback]);

  useEffect(() => {
    playback.current.allowed = isPlaying && !reduced && !popupOpen;
    syncPlayback();
  }, [isPlaying, reduced, popupOpen, syncPlayback]);

  useEffect(() => {
    const state = playback.current;
    const section = root.current;
    const feature = card.current;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === section) state.sectionVisible = entry.isIntersecting;
        if (entry.target === feature) state.visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      });
      syncPlayback();
    }, { threshold: [0, 0.25] });
    observer.observe(section);
    observer.observe(feature);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [syncPlayback]);

  useEffect(() => {
    if (reduced) return;
    const state = playback.current;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const context = gsap.context(() => {
      gsap.from(".fb-intro", { autoAlpha: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      gsap.from(".fb-shell", { autoAlpha: 0, x: 24, y: 16, duration: 1, ease: "power3.out", scrollTrigger: { trigger: card.current, start: "top 94%", once: true } });
      gsap.from(".fb-client-button", { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".fb-clients", start: "top 96%", once: true } });
      state.loops = [
        gsap.to(".fb-orb", { x: 20, y: -16, scale: 1.12, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".fb-halo", { rotation: 360, duration: 70, ease: "none", repeat: -1, paused: true }),
        gsap.to(".fb-signal", { scale: 1.3, opacity: 0.45, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
      ];
      syncPlayback();
    }, el);
    return () => {
      context.revert();
      state.loops = [];
    };
  }, [reduced, syncPlayback]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (popupOpen) {
      gsap.set(panel, { visibility: "visible" });
      if (!panel.open) panel.showModal();
      const tween = gsap.fromTo(panel, { opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : 0.97 }, { opacity: 1, y: 0, scale: 1, duration: reduced ? 0 : 0.35, ease: "power3.out", overwrite: true });
      panel.querySelector("button").focus({ preventScroll: true });
      return () => tween.kill();
    }
    if (panel.open) {
      const tween = gsap.to(panel, {
        opacity: 0, y: reduced ? 0 : 10, scale: reduced ? 1 : 0.98, duration: reduced ? 0 : 0.2, overwrite: true,
        onComplete: () => { panel.close(); opener.current?.focus({ preventScroll: true }); },
      });
      return () => tween.kill();
    }
  }, [popupOpen, reduced]);

  const review = REVIEWS[activeIndex];

  return (
    <section
      ref={root}
      id="feedback"
      aria-labelledby="fb-heading"
      className={[display.variable, body.variable, "relative overflow-x-clip bg-[#F3F7FB] py-12 font-[family-name:var(--fb-body)] text-[#0E2A4D] sm:py-16 lg:py-20"].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="fb-orb absolute -right-40 top-12 size-96 rounded-full bg-[#00AEEF]/10 blur-[100px]" />
        <span className="fb-orb absolute -left-32 bottom-0 size-80 rounded-full bg-[#17508F]/5 blur-[90px]" />
      </div>

      <div className="container relative mx-auto min-w-0 px-4 sm:px-6">
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 xl:gap-16">
          <header className="fb-intro min-w-0">
            <p className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17508F]">
              <span className="fb-signal size-1.5 shrink-0 rounded-full bg-[#00AEEF]" />Client voices
            </p>
            <h2 id="fb-heading" className="max-w-[14ch] font-[family-name:var(--fb-display)] text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-tight [overflow-wrap:anywhere]">
              What our<br className="hidden lg:block" /> clients <span className="text-[#1586B7]">say.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#546B83] sm:text-base sm:leading-7">
              Don’t just take our word for it. Hear from the organizations we’ve helped transform.
            </p>

            <div className="mt-6 max-w-md rounded-2xl border border-[#17508F]/10 bg-white/80 p-5 sm:mt-8 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#617B94]">Client-reported impact</p>
              <div className="mt-3 grid" aria-live={isPlaying && !reduced ? "off" : "polite"}>
                {REVIEWS.map((item, i) => (
                  <div key={item.name} className="fb-impact-panel col-start-1 row-start-1 flex min-w-0 flex-wrap items-end gap-x-4 gap-y-2" aria-hidden={activeIndex !== i} style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}>
                    <span className="font-[family-name:var(--fb-display)] text-[clamp(3rem,6.5vw,5.25rem)] font-semibold leading-none tracking-[-0.06em] text-[#17508F] max-[359px]:text-[min(3rem,25vw)]">{item.result}</span>
                    <span className="max-w-[16ch] min-w-0 pb-1 text-sm font-medium leading-5 text-[#546B83] [overflow-wrap:anywhere]">{item.outcome}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-px w-12 bg-[#00AEEF]" aria-hidden="true" />
            </div>
          </header>

          <div className="fb-shell min-w-0">
            <div
              ref={card}
              role="region"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              tabIndex={0}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") { playback.current.hover = true; syncPlayback(); } }}
              onPointerLeave={() => { playback.current.hover = false; syncPlayback(); }}
              onFocusCapture={() => { playback.current.focus = true; syncPlayback(); }}
              onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { playback.current.focus = false; syncPlayback(); } }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  select(active.current + (event.key === "ArrowLeft" ? -1 : 1));
                }
              }}
              onPointerDown={(event) => {
                if (event.pointerType === "touch" && !event.target.closest("button")) swipe.current = { x: event.clientX, y: event.clientY };
              }}
              onPointerUp={(event) => {
                const start = swipe.current;
                swipe.current = null;
                if (!start) return;
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) select(active.current + (dx < 0 ? 1 : -1));
              }}
              onPointerCancel={() => { swipe.current = null; }}
              className="fb-card relative min-w-0 touch-pan-y overflow-hidden rounded-[1.75rem] bg-[#0F2F57] p-5 text-white shadow-[0_24px_65px_-25px_rgba(14,42,77,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17508F] sm:rounded-[2rem] sm:p-7 lg:p-9"
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <span className="fb-halo absolute -right-24 -top-28 size-80 rounded-full border border-white/10">
                  <span className="absolute inset-5 rounded-full border border-white/5" />
                  <span className="absolute bottom-14 left-3 size-2 rounded-full bg-[#00AEEF]/70" />
                </span>
                <span className="absolute -bottom-24 -left-16 size-64 rounded-full bg-[#00AEEF]/10 blur-3xl" />
              </div>
              <div className="relative flex items-start justify-between gap-4">
                <QuoteMark className="size-9 shrink-0 text-[#49C8F6]" />
                <span className="min-w-0 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1BDD9] [overflow-wrap:anywhere]">A client’s perspective</span>
              </div>

              <div className="fb-review-stage relative mt-6 grid min-w-0" aria-live={isPlaying && !reduced ? "off" : "polite"} aria-atomic="true">
                {REVIEWS.map((item, i) => (
                  <article
                    key={item.name}
                    id={"fb-review-" + i}
                    className="fb-review-panel col-start-1 row-start-1 flex min-w-0 flex-col [overflow-wrap:anywhere]"
                    aria-hidden={activeIndex !== i}
                    inert={activeIndex !== i}
                    style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Stars />
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#BDEBFF]">{item.industry}</span>
                    </div>
                    <blockquote className="mt-5">
                      <p className="line-clamp-5 font-[family-name:var(--fb-display)] text-xl font-medium leading-[1.5] tracking-tight sm:text-2xl xl:text-[1.75rem]">“{item.quote}”</p>
                    </blockquote>
                    <footer className="mt-auto flex min-w-0 items-center gap-3 pt-7">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold tracking-wide text-[#BDEBFF]" aria-hidden="true">{item.initials}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white sm:text-base">{item.name}</p>
                        <p className="mt-1 text-xs leading-5 text-[#AEC5DE]">{item.role}<span className="mx-1.5 text-white/30" aria-hidden="true">/</span>{item.company}</p>
                      </div>
                    </footer>
                  </article>
                ))}
              </div>

              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button type="button" onClick={openReview} aria-haspopup="dialog" aria-controls="fb-review-popup" className="inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6BD7FF] motion-reduce:transition-none sm:text-sm">
                  <span className="min-w-0 break-words">Read full review</span><Arrow className="size-4 shrink-0" />
                </button>
                <span className="text-[11px] font-medium tabular-nums text-[#9AB5D2]">{"0" + (activeIndex + 1)}<span className="mx-2 text-white/25">/</span>03</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10" aria-hidden="true"><div className="fb-progress h-full w-full origin-left bg-[#00AEEF] [transform:scaleX(0)]" /></div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-medium text-[#637D96]">Perspectives across industries</p>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => select(active.current - 1)} aria-label="Previous testimonial" className="flex size-[44px] items-center justify-center rounded-full border border-[#17508F]/20 bg-white text-[#17508F] transition-colors hover:bg-[#E4F4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:transition-none sm:size-11"><Arrow back /></button>
                <button type="button" onClick={togglePlayback} aria-label={isPlaying ? "Pause automatic reviews" : "Play automatic reviews"} aria-pressed={isPlaying && !reduced} className="flex size-[44px] items-center justify-center rounded-full border border-[#17508F]/20 bg-white text-[#17508F] transition-colors hover:bg-[#E4F4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:hidden sm:size-11">
                  <svg className="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">{isPlaying ? <path d="M5 4h3v12H5zm7 0h3v12h-3z" /> : <path d="m7 3 9 7-9 7V3Z" />}</svg>
                </button>
                <button type="button" onClick={() => select(active.current + 1)} aria-label="Next testimonial" className="flex size-[44px] items-center justify-center rounded-full border border-[#17508F]/20 bg-white text-[#17508F] transition-colors hover:bg-[#E4F4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:transition-none sm:size-11"><Arrow /></button>
              </div>
            </div>
          </div>
        </div>

        <nav className="fb-clients mt-7 grid min-w-0 grid-cols-3 gap-2 sm:gap-3 lg:mt-9" aria-label="Choose a client review">
          {REVIEWS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              data-feedback-choice
              aria-label={"Show review from " + item.name}
              aria-controls={"fb-review-" + i}
              aria-pressed={activeIndex === i}
              onClick={() => select(i)}
              className={["fb-client-button flex min-h-14 min-w-0 items-center justify-center gap-3 rounded-xl border px-2 py-3 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:transition-none sm:justify-start sm:px-4 sm:text-left", activeIndex === i ? "border-[#00AEEF]/60 bg-white shadow-sm" : "border-[#17508F]/10 bg-white/40 hover:border-[#17508F]/25 hover:bg-white/80"].join(" ")}
            >
              <span className={["hidden size-9 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold sm:flex", activeIndex === i ? "bg-[#17508F] text-white" : "bg-[#E4EDF6] text-[#17508F]"].join(" ")} aria-hidden="true">{item.initials}</span>
              <span className="min-w-0 break-words">
                <span className="hidden text-xs font-semibold text-[#0E2A4D] sm:block">{item.name}</span>
                <span className={["block text-[10px] leading-4 sm:mt-1 sm:text-[11px]", activeIndex === i ? "font-semibold text-[#17508F]" : "text-[#637D96]"].join(" ")}>{item.industry}</span>
              </span>
            </button>
          ))}
        </nav>
      </div>

      <dialog
        ref={dialog}
        id="fb-review-popup"
        aria-labelledby="fb-popup-heading"
        aria-describedby="fb-popup-quote"
        onCancel={(event) => { event.preventDefault(); setPopupOpen(false); }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const buttons = event.currentTarget.querySelectorAll("button");
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setPopupOpen(false);
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-y-auto rounded-3xl border border-[#17508F]/10 bg-white p-0 text-[#0E2A4D] shadow-2xl backdrop:bg-[#06162C]/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden bg-[#EDF6FC] p-5 sm:p-7">
          <QuoteMark className="size-9 text-[#00AEEF]" />
          <span className="mt-4 inline-block max-w-full rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#17508F] [overflow-wrap:anywhere]">{review.industry}</span>
          <h3 id="fb-popup-heading" className="mt-3 max-w-[calc(100%-2rem)] font-[family-name:var(--fb-display)] text-2xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{review.name}’s experience</h3>
          <button type="button" onClick={() => setPopupOpen(false)} aria-label="Close full review" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-white text-[#17508F] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F]">
            <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
          </button>
        </div>
        <div className="p-5 sm:p-7">
          <Stars />
          <blockquote className="mt-4"><p id="fb-popup-quote" className="font-[family-name:var(--fb-display)] text-lg font-medium leading-relaxed tracking-tight [overflow-wrap:anywhere] sm:text-xl">“{review.quote}”</p></blockquote>
          <div className="mt-5 flex min-w-0 items-center gap-3 border-t border-[#17508F]/10 pt-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E5F4FC] text-xs font-semibold text-[#17508F]" aria-hidden="true">{review.initials}</span>
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <p className="text-sm font-semibold">{review.name}</p>
              <p className="mt-1 text-xs leading-5 text-[#637D96]">{review.role}, {review.company}</p>
            </div>
          </div>
          <div className="mt-5 rounded-xl bg-[#F1F7FC] px-4 py-3 text-sm leading-6 text-[#526F89] [overflow-wrap:anywhere]">
            <span className="font-semibold text-[#17508F]">{review.result}</span> {review.outcome}, as shared in this review.
          </div>
          <button type="button" onClick={() => setPopupOpen(false)} className="mt-5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[#17508F]/20 px-4 py-2 text-sm font-semibold text-[#17508F] transition-colors hover:bg-[#EDF7FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17508F] motion-reduce:transition-none"><Arrow back className="size-4 shrink-0" /><span className="min-w-0 break-words">Back to reviews</span></button>
        </div>
      </dialog>
    </section>
  );
}
