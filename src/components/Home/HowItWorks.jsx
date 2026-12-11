"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--hw-display" });
const body = Inter({ subsets: ["latin"], variable: "--hw-body" });

const STAGES = [
  { name: "Discover", text: "We evaluate your current data maturity and define specific business targets." },
  { name: "Discuss", text: "Our consultants identify bottlenecks and align on a strategic roadmap for feasibility." },
  { name: "Design", text: "We architect custom technical logic and scalable infrastructures tailored to your budget." },
  { name: "Deployment", text: "Our engineers execute the \u201CGo-Live\u201D phase to ensure a seamless, secure transition." },
  { name: "Delivery", text: "We provide comprehensive team training and handovers for long-term success." },
];

const BLUE = "#17508F";
const CYAN = "#00AEEF";
const NODE_ACTIVE = { backgroundColor: BLUE, color: "#fff", borderColor: CYAN, scale: 1.2 };
const NODE_DONE = { backgroundColor: BLUE, color: "#fff", borderColor: BLUE, scale: 1 };
const NODE_TODO = { backgroundColor: "#ffffff", color: BLUE, borderColor: "rgba(23,80,143,0.3)", scale: 1 };

export default function HowItWorks() {
  const root = useRef(null);
  const trigger = useRef(null);
  const navigation = useRef(null);

  const goTo = (i) => {
    navigation.current?.(i);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const mm = gsap.matchMedia(el);

    /* ---------------- Live, pinned version ---------------- */
    mm.add("(prefers-reduced-motion: no-preference)", (context, contextSafe) => {
      const q = (s) => gsap.utils.toArray(s, el);
      const nodes = q(".hw-dot");
      const labels = q(".hw-label");
      const rings = q(".hw-ring");
      const items = q(".hw-item");
      const packets = q(".hw-packet");
      const stage = el.querySelector(".hw-stage");
      const pop = el.querySelector(".hw-pop");
      const arrow = el.querySelector(".hw-arrow");
      const toast = el.querySelector(".hw-toast");
      const toastText = el.querySelector(".hw-toast-text");
      const fill = el.querySelector(".hw-fill");

      /* Ambient motion that never stops */
      gsap.to(el, { backgroundPosition: "28px 28px", duration: 7, ease: "none", repeat: -1 });
      gsap.to(".hw-flow", { backgroundPosition: "40px 0px", duration: 1.2, ease: "none", repeat: -1 });
      gsap.fromTo(".hw-shimmer", { xPercent: -100 }, { xPercent: 300, duration: 1.6, ease: "power1.inOut", repeat: -1 });
      packets.forEach((p, i) => {
        gsap
          .timeline({ repeat: -1, delay: i * 0.9 })
          .fromTo(p, { left: "0%", opacity: 0 }, { left: "100%", duration: 2.7, ease: "none" }, 0)
          .to(p, { opacity: 1, duration: 0.3 }, 0)
          .to(p, { opacity: 0, duration: 0.3 }, 2.4);
      });
      gsap.set(rings, { opacity: 0 });
      const ringTw = rings.map((r) =>
        gsap.fromTo(r, { scale: 1, opacity: 0.8 }, { scale: 1.9, opacity: 0, duration: 1.4, ease: "power1.out", repeat: -1, paused: true })
      );

      /* The popup follows the active stage */
      let cur = -1;
      const place = (i, animate) => {
        const W = stage.offsetWidth;
        const pw = pop.offsetWidth;
        const c = W * (0.1 + 0.2 * i);
        const left = gsap.utils.clamp(0, Math.max(0, W - pw), c - pw / 2);
        const d = animate ? 0.6 : 0;
        gsap.to(pop, { x: left, duration: d, ease: "power3.out", overwrite: "auto" });
        gsap.to(arrow, { x: c - left - 8, duration: d, ease: "power3.out", overwrite: "auto" });
      };

      let toastTl;
      const showToast = (name) => {
        toastText.textContent = `${name} complete`;
        toastTl && toastTl.kill();
        toastTl = gsap
          .timeline()
          .fromTo(toast, { autoAlpha: 0, y: -10, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(2)" })
          .to(toast, { autoAlpha: 0, y: -6, duration: 0.3 }, "+=1.6");
      };

      const setStage = contextSafe((i) => {
        if (i === cur) return;
        const prev = cur;
        cur = i;

        nodes.forEach((dot, k) => {
          dot.parentElement.setAttribute("aria-pressed", String(k === i));
          const s = k === i ? NODE_ACTIVE : k < i ? NODE_DONE : NODE_TODO;
          gsap.to(dot, { ...s, duration: 0.4, ease: k === i ? "back.out(2)" : "power2.out", overwrite: "auto" });
          gsap.to(labels[k], { opacity: k <= i ? 1 : 0.5, duration: 0.3 });
          if (k === i) ringTw[k].play();
          else {
            ringTw[k].pause();
            gsap.set(rings[k], { opacity: 0 });
          }
        });

        gsap.to(items.filter((item, k) => k !== i), { autoAlpha: 0, y: -8, duration: 0.2, overwrite: true });
        gsap.fromTo(
          items[i],
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.45, delay: prev > -1 ? 0.12 : 0, ease: "power2.out", overwrite: true }
        );
        place(i, prev > -1);
        if (prev > -1) gsap.fromTo(pop, { scale: 0.95 }, { scale: 1, duration: 0.55, ease: "back.out(2.4)" });
        if (prev > -1 && i > prev) showToast(STAGES[i - 1].name);
      });

      /* Scroll drives the pipeline */
      gsap.set(items, { autoAlpha: 0 });
      gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });
      const fillTo = gsap.quickTo(fill, "scaleX", { duration: 0.35, ease: "power2.out" });

      setStage(0);

      navigation.current = (i) => {
        const st = trigger.current;
        if (st) {
          window.scrollTo({ top: st.start + (i / (STAGES.length - 1)) * (st.end - st.start), behavior: "smooth" });
        } else {
          setStage(i);
          fillTo(i / (STAGES.length - 1));
        }
      };

      const siteHeader = document.querySelector("body > header");
      let resizeFrame;
      const resize = contextSafe(() => {
        el.style.setProperty("--hw-popup-height", `${pop.offsetHeight}px`);
        place(cur, false);
        const headerHeight = Math.ceil(siteHeader?.getBoundingClientRect().height || 0);
        const fits = el.offsetHeight + headerHeight + 16 <= window.innerHeight;
        if (!fits) {
          trigger.current?.kill();
          trigger.current = null;
          fillTo(cur / (STAGES.length - 1));
          return;
        }
        if (!trigger.current) {
          trigger.current = ScrollTrigger.create({
            id: "how-it-works",
            trigger: el,
            start: () => `top top+=${Math.max(
              Math.ceil(siteHeader?.getBoundingClientRect().height || 0) + 16,
              window.innerHeight - el.offsetHeight,
            )}`,
            end: () => `+=${el.offsetHeight}`,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              fillTo(self.progress);
              setStage(Math.round(self.progress * (STAGES.length - 1)));
            },
          });
        }
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
      const onResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(resize);
      };
      resize();
      const observer = new ResizeObserver(onResize);
      observer.observe(pop);
      if (siteHeader) observer.observe(siteHeader);
      window.addEventListener("resize", onResize);
      return () => {
        cancelAnimationFrame(resizeFrame);
        observer.disconnect();
        window.removeEventListener("resize", onResize);
        trigger.current = null;
        navigation.current = null;
      };
    });

    /* ---------------- Reduced motion: static, fully readable ---------------- */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      const items = el.querySelectorAll(".hw-item");
      const buttons = el.querySelectorAll("button");
      navigation.current = (i) => {
        buttons.forEach((button, k) => button.setAttribute("aria-pressed", String(k === i)));
        items[i].scrollIntoView({ block: "nearest", behavior: "instant" });
      };
      return () => { navigation.current = null; };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="hw-heading"
      className={`${display.variable} ${body.variable} overflow-hidden bg-[#EEF3F9] py-8 font-[family-name:var(--hw-body)] text-[#0E2A4D] sm:py-10 lg:py-12`}
      style={{
        backgroundImage: "radial-gradient(rgba(23,80,143,0.16) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        backgroundPosition: "0px 0px",
      }}
    >
      <div className="container mx-auto min-w-0 px-4 sm:px-6">
        <header className="max-w-3xl">
          <h2
            id="hw-heading"
            className="font-[family-name:var(--hw-display)] text-[clamp(1.5rem,4vw,3rem)] font-semibold leading-[1.05] tracking-tight text-[#17508F]"
          >
            How Our Data Management Company Works
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 md:mt-4 md:text-lg md:leading-8">
            Zylo follows a structured five-stage delivery framework designed to reduce risk and maintain technical
            alignment throughout execution.
          </p>
        </header>

        <div className="hw-stage relative mt-10 h-[calc(var(--hw-popup-height,14rem)+6rem)] motion-reduce:h-auto sm:mt-12">
          {/* completion toast */}
          <div className="hw-toast invisible absolute -top-8 right-0 flex max-w-full items-center gap-2 rounded-full bg-[#17508F] px-3 py-1.5 text-xs font-medium text-white shadow-lg sm:-top-10 sm:px-4 sm:py-2 sm:text-sm">
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="#00AEEF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10.5 8.2 14.5 16 6" />
            </svg>
            <span className="hw-toast-text" />
          </div>

          {/* pipeline */}
          <div className="relative h-14">
            <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-[#17508F]/15" />
            <div className="absolute left-[10%] top-1/2 h-[3px] w-[80%] -translate-y-1/2">
              <div className="hw-fill h-full w-full overflow-hidden rounded bg-[#17508F]">
                <div
                  className="hw-flow h-full w-full"
                  style={{
                    backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.85) 0 8px, transparent 8px 20px)",
                    backgroundPosition: "0px 0px",
                  }}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute left-[10%] top-1/2 h-0 w-[80%]" aria-hidden="true">
              {[0, 1, 2].map((n) => (
                <span
                  key={n}
                  className="hw-packet absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00AEEF] opacity-0 shadow-[0_0_14px_4px_rgba(0,174,239,0.6)]"
                />
              ))}
            </div>

            {STAGES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${s.name}, stage ${i + 1} of 5`}
                aria-pressed={i === 0}
                className="absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17508F]"
                style={{ left: `${10 + i * 20}%` }}
              >
                <span className="hw-ring absolute inset-0 rounded-full border-2 border-[#00AEEF] opacity-0" />
                <span className="hw-dot relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#17508F]/30 bg-white text-base font-semibold text-[#17508F] shadow-sm">
                  {i + 1}
                </span>
              </button>
            ))}

            {STAGES.map((s, i) => (
              <span
                key={s.name}
                aria-hidden="true"
                className="hw-label absolute top-[calc(50%+1.85rem)] -translate-x-1/2 text-[10px] font-semibold opacity-50 sm:text-xs md:text-base"
                style={{ left: `${10 + i * 20}%` }}
              >
                {s.name}
              </span>
            ))}
          </div>

          {/* live popup */}
          <div
            aria-live="polite"
            className="hw-pop absolute left-0 top-24 w-full max-w-[22rem] rounded-2xl bg-white p-4 shadow-[0_24px_50px_-14px_rgba(14,42,77,0.3)] ring-1 ring-[#0E2A4D]/10 motion-reduce:relative motion-reduce:top-auto motion-reduce:mt-10 motion-reduce:max-w-none md:max-w-[26rem] md:p-5"
          >
            <div className="hw-arrow absolute -top-2 left-0 h-4 w-4 motion-reduce:hidden" aria-hidden="true">
              <span className="block h-4 w-4 rotate-45 border-l border-t border-[#0E2A4D]/10 bg-white" />
            </div>

            <div className="hw-items grid motion-reduce:flex motion-reduce:flex-col motion-reduce:gap-6">
              {STAGES.map((s, i) => (
                <div key={s.name} className="hw-item col-start-1 row-start-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#17508F]">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-[#00AEEF] opacity-70 motion-safe:animate-ping" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00AEEF]" />
                    </span>
                    Live, stage {i + 1} of 5
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--hw-display)] text-xl font-semibold tracking-tight sm:text-2xl">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 sm:text-base sm:leading-7">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 h-[3px] overflow-hidden rounded bg-[#17508F]/10" aria-hidden="true">
              <div className="hw-shimmer h-full w-1/3 rounded bg-[#00AEEF]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
