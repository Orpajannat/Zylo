
"use client";

import { useEffect, useRef } from "react";
import { outcomes, services } from "./servicesData";
import { Arrow, containerClass, Eyebrow } from "./ServicesUI";

function OutcomeIcon({ type }) {
  const paths = {
    insight: "M4 19V5m0 14h16M8 14l4-5 4 2 4-6m-4 0h4v4",
    platform: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5",
    connected:
      "M8 8h8v8H8V8ZM12 2v6m0 8v6M2 12h6m8 0h6M4 4l4 4m8 8 4 4M4 20l4-4m8-8 4-4",
  };

  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[type] || paths.insight} />
    </svg>
  );
}

export default function OutcomeExplorer({
  displayClass,
  activeOutcome,
  onSelectOutcome,
  onSelectService,
}) {
  const root = useRef(null);
  const panel = useRef(null);

  const selected =
    outcomes.find((outcome) => outcome.key === activeOutcome) ||
    outcomes[0];

  // Scroll reveal animation
  useEffect(() => {
    if (!root.current) return;

    const elements = root.current.querySelectorAll("[data-services-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      elements.forEach((element) => {
        element.classList.add("outcome-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("outcome-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Pop-up animation when selected outcome changes
  useEffect(() => {
    if (!panel.current) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const animation = panel.current.animate(
      [
        {
          opacity: 0,
          transform: "translateY(35px) scale(0.96)",
          filter: "blur(7px)",
        },
        {
          opacity: 1,
          transform: "translateY(-4px) scale(1.01)",
          filter: "blur(0)",
          offset: 0.75,
        },
        {
          opacity: 1,
          transform: "translateY(0) scale(1)",
          filter: "blur(0)",
        },
      ],
      {
        duration: 650,
        easing: "cubic-bezier(.16,1,.3,1)",
      }
    );

    return () => animation.cancel();
  }, [activeOutcome]);

  // Keyboard navigation between outcome tabs
  function onKeyDown(event, index) {
    let next;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % outcomes.length;
    } else if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowUp"
    ) {
      next = (index + outcomes.length - 1) % outcomes.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = outcomes.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    onSelectOutcome(outcomes[next].key);

    event.currentTarget
      .closest('[role="tablist"]')
      .querySelectorAll('[role="tab"]')[next]
      .focus({ preventScroll: true });
  }

  return (
    <section
      ref={root}
      id="service-outcomes"
      aria-labelledby="service-outcomes-heading"
      className="outcome-section relative isolate scroll-mt-28 overflow-hidden bg-[#F5FAFD] py-14 sm:py-16 lg:py-20"
    >
      <style jsx>{`
        /* =====================================
           SECTION BACKGROUND
        ===================================== */

        .outcome-section {
          position: relative;
          isolation: isolate;
          background:
            radial-gradient(
              ellipse at 85% 15%,
              rgba(56, 189, 248, 0.10),
              transparent 40%
            ),
            linear-gradient(135deg, #f8fcff, #f0f7fc 55%, #ffffff);
        }

        .outcome-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        /* =====================================
           FLOATING BLUE LIGHT ORBS
        ===================================== */

        .outcome-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(65px);
          will-change: transform;
        }

        .orb-sky {
          width: 380px;
          height: 380px;
          top: -100px;
          right: -70px;
          background: rgba(56, 189, 248, 0.24);
          animation: float-sky 9s ease-in-out infinite alternate;
        }

        .orb-navy {
          width: 320px;
          height: 320px;
          bottom: -100px;
          left: -90px;
          background: rgba(11, 31, 58, 0.12);
          animation: float-navy 11s ease-in-out infinite alternate;
        }

        .orb-light {
          width: 220px;
          height: 220px;
          top: 45%;
          left: 48%;
          background: rgba(125, 211, 252, 0.20);
          animation: float-light 8s ease-in-out infinite alternate;
        }

        @keyframes float-sky {
          0% {
            transform: translate(0, 0) scale(0.85);
          }
          100% {
            transform: translate(-130px, 100px) scale(1.25);
          }
        }

        @keyframes float-navy {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(130px, -85px) scale(1.2);
          }
        }

        @keyframes float-light {
          0% {
            transform: translate(-50px, 20px) scale(0.8);
          }
          100% {
            transform: translate(65px, -55px) scale(1.25);
          }
        }

        /* =====================================
           MOVING BACKGROUND WAVES
        ===================================== */

        .outcome-wave {
          position: absolute;
          width: 120%;
          height: 65%;
          left: -10%;
          opacity: 0.65;
        }

        .outcome-wave-top {
          top: -5%;
          animation: wave-top 12s ease-in-out infinite alternate;
        }

        .outcome-wave-bottom {
          bottom: -12%;
          animation: wave-bottom 15s ease-in-out infinite alternate;
        }

        @keyframes wave-top {
          from {
            transform: translateX(-35px) translateY(-10px) scale(1);
          }
          to {
            transform: translateX(35px) translateY(35px) scale(1.08);
          }
        }

        @keyframes wave-bottom {
          from {
            transform: translateX(30px) translateY(15px);
          }
          to {
            transform: translateX(-40px) translateY(-30px);
          }
        }

        /* =====================================
           MOVING LIGHT SWEEP
        ===================================== */

        .outcome-light-sweep {
          position: absolute;
          top: -30%;
          left: -65%;
          width: 45%;
          height: 160%;
          transform: rotate(22deg);

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.75),
            rgba(56, 189, 248, 0.12),
            transparent
          );

          animation: light-sweep 12s ease-in-out infinite;
        }

        @keyframes light-sweep {
          0% {
            left: -65%;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          75% {
            opacity: 0.8;
          }
          100% {
            left: 135%;
            opacity: 0;
          }
        }

        /* =====================================
           HEADING ANIMATION
        ===================================== */

        .heading-line {
          position: relative;
          width: 95px;
          height: 4px;
          margin-top: 22px;
          overflow: hidden;
          border-radius: 20px;
          background: #d6edf9;
        }

        .heading-line::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          border-radius: inherit;
          background: #0284c7;
          animation: heading-line-move 2.5s ease-in-out infinite alternate;
        }

        @keyframes heading-line-move {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(125%);
          }
        }

        /* =====================================
           SCROLL REVEAL
        ===================================== */

        [data-services-reveal] {
          opacity: 0;
          transform: translateY(35px);
          filter: blur(4px);

          transition:
            opacity 0.9s ease,
            transform 0.9s cubic-bezier(.16,1,.3,1),
            filter 0.9s ease;
        }

        [data-services-reveal].outcome-visible {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        [data-services-reveal="1"] {
          transition-delay: 0.12s;
        }

        [data-services-reveal="2"] {
          transition-delay: 0.22s;
        }

        /* =====================================
           OUTCOME TABS
        ===================================== */

        .outcome-tab {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transform-style: preserve-3d;

          transition:
            transform 0.5s cubic-bezier(.16,1,.3,1),
            box-shadow 0.5s ease,
            border-color 0.5s ease,
            background 0.5s ease;
        }

        .outcome-tab::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0;

          background: linear-gradient(
            135deg,
            rgba(56, 189, 248, 0.16),
            rgba(255, 255, 255, 0.9)
          );

          transition: opacity 0.5s ease;
        }

        .outcome-tab:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 35px rgba(11, 31, 58, 0.09);
        }

        .outcome-tab:hover::before {
          opacity: 1;
        }

        .outcome-tab.is-active {
          box-shadow:
            0 12px 35px rgba(11, 31, 58, 0.07),
            0 0 0 1px rgba(56, 189, 248, 0.12);
        }

        .outcome-tab.is-active::before {
          opacity: 1;
        }

        .outcome-tab-icon {
          transition:
            transform 0.55s cubic-bezier(.16,1,.3,1),
            color 0.4s ease;
        }

        .outcome-tab:hover .outcome-tab-icon,
        .outcome-tab.is-active .outcome-tab-icon {
          transform: scale(1.2) rotate(-8deg);
          color: #0284c7;
        }

        .outcome-tab-number {
          transition:
            color 0.4s ease,
            transform 0.4s ease;
        }

        .outcome-tab:hover .outcome-tab-number {
          transform: translateY(-3px);
          color: #0284c7;
        }

        .outcome-tab-title {
          transition:
            color 0.4s ease,
            transform 0.45s ease;
        }

        .outcome-tab:hover .outcome-tab-title {
          transform: translateX(4px);
          color: #0369a1;
        }

        /* Active indicator */

        .tab-indicator {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 3px;
          background: #0284c7;
          transition: width 0.6s cubic-bezier(.16,1,.3,1);
        }

        .outcome-tab.is-active .tab-indicator {
          width: 100%;
        }

        /* =====================================
           POP-UP PANEL
        ===================================== */

        .outcome-panel {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(186, 230, 253, 0.75);
          box-shadow: 0 18px 55px rgba(11, 31, 58, 0.055);
        }

        .panel-glow {
          position: absolute;
          top: -110px;
          right: -100px;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          pointer-events: none;
          background: rgba(56, 189, 248, 0.12);
          filter: blur(55px);
          animation: panel-glow 7s ease-in-out infinite alternate;
        }

        @keyframes panel-glow {
          from {
            transform: translate(0, 0) scale(0.8);
          }
          to {
            transform: translate(-45px, 45px) scale(1.3);
          }
        }

        .panel-result {
          animation: result-appear 0.65s ease both;
        }

        @keyframes result-appear {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =====================================
           SERVICE LINK CARDS
        ===================================== */

        .outcome-service-card {
          position: relative;
          overflow: hidden;

          transition:
            transform 0.5s cubic-bezier(.16,1,.3,1),
            box-shadow 0.5s ease,
            border-color 0.4s ease,
            background 0.4s ease;
        }

        .outcome-service-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -110%;
          width: 60%;
          height: 100%;

          transform: skewX(-22deg);

          background: linear-gradient(
            90deg,
            transparent,
            rgba(56, 189, 248, 0.15),
            transparent
          );

          transition: left 0.8s ease;
        }

        .outcome-service-card:hover::before {
          left: 150%;
        }

        .outcome-service-card:hover {
          transform: translateY(-6px) scale(1.015);
          border-color: #7dd3fc;
          background: #eff9ff;
          box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);
        }

        .service-card-label {
          transition: color 0.4s ease;
        }

        .outcome-service-card:hover .service-card-label {
          color: #0284c7;
        }

        .service-card-title {
          transition:
            color 0.4s ease,
            transform 0.4s ease;
        }

        .outcome-service-card:hover .service-card-title {
          color: #075985;
          transform: translateX(3px);
        }

        .service-card-arrow {
          transition: transform 0.4s ease;
        }

        .outcome-service-card:hover .service-card-arrow {
          transform: translate(4px, -4px);
        }

        /* =====================================
           RESPONSIVE
        ===================================== */

        @media (max-width: 640px) {
          .orb-sky {
            width: 230px;
            height: 230px;
            right: -90px;
          }

          .orb-navy {
            width: 200px;
            height: 200px;
            left: -90px;
          }

          .orb-light {
            width: 150px;
            height: 150px;
          }

          .outcome-light-sweep {
            width: 65%;
          }
        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .outcome-orb,
          .outcome-wave,
          .outcome-light-sweep,
          .heading-line::after,
          .panel-glow,
          .panel-result {
            animation: none !important;
          }

          [data-services-reveal] {
            opacity: 1;
            transform: none;
            filter: none;
            transition: none;
          }

          .outcome-tab,
          .outcome-tab-icon,
          .outcome-service-card,
          .service-card-arrow {
            transition: none;
          }
        }
      `}</style>

      {/* =====================================
          ANIMATED BACKGROUND
      ===================================== */}

      <div className="outcome-background" aria-hidden="true">
        {/* Floating lights */}

        <div className="outcome-orb orb-sky" />
        <div className="outcome-orb orb-navy" />
        <div className="outcome-orb orb-light" />

        {/* Flowing waves */}

        <svg
          className="outcome-wave outcome-wave-top"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="outcomeSkyWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
              <stop offset="60%" stopColor="#7DD3FC" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M-100 120 C180 10 330 80 550 145 C780 215 890 30 1110 65 C1300 95 1380 175 1540 110 L1540 0 L-100 0Z"
            fill="url(#outcomeSkyWave)"
          />
        </svg>

        <svg
          className="outcome-wave outcome-wave-bottom"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="outcomeNavyWave"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          <path
            d="M-100 390 C170 270 340 340 540 400 C760 470 900 300 1100 350 C1280 390 1400 450 1540 330 L1540 700 L-100 700Z"
            fill="url(#outcomeNavyWave)"
          />
        </svg>

        <div className="outcome-light-sweep" />
      </div>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <div className={`${containerClass} relative z-10`}>
        {/* Heading */}

        <div
          data-services-reveal
          className="mb-8 grid min-w-0 gap-5 lg:mb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16"
        >
          <div>
            <Eyebrow>01 / Start with your ambition</Eyebrow>

            <h2
              id="service-outcomes-heading"
              className={`${displayClass} mt-5 max-w-[22ch] text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.05em] text-[#0B1F3A]`}
            >
              What would you
              <br className="hidden sm:block" />
              like to change?
            </h2>

            <div className="heading-line" />
          </div>

          <p className="max-w-[42ch] text-sm leading-7 text-[#526B7D] lg:justify-self-end">
            Start with the business outcome. We&apos;ll connect the expertise
            and technology to help you get there.
          </p>
        </div>

        {/* =====================================
            OUTCOME TABS
        ===================================== */}

        <div
          data-services-reveal="1"
          role="tablist"
          aria-label="Choose your business goal"
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {outcomes.map((outcome, index) => {
            const isActive = outcome.key === activeOutcome;

            return (
              <button
                key={outcome.key}
                type="button"
                role="tab"
                id={`chapter-${outcome.key}`}
                aria-selected={isActive}
                aria-controls="service-outcome-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectOutcome(outcome.key)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`outcome-tab group flex min-w-0 cursor-pointer items-center gap-4 rounded-t-xl border-b-2 px-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] sm:flex-col sm:items-start sm:gap-5 sm:px-6 sm:py-7 ${
                  isActive
                    ? "is-active border-[#0284C7] bg-white"
                    : "border-[#DCE8F0] bg-white/65 hover:border-[#7DD3FC]"
                }`}
              >
                <span className="flex items-center gap-3 text-[#548797]">
                  <span className="outcome-tab-number font-mono text-[10px] text-[#83A1AD]">
                    0{index + 1}
                  </span>

                  <span className="outcome-tab-icon">
                    <OutcomeIcon type={outcome.icon} />
                  </span>
                </span>

                <span
                  className={`${displayClass} outcome-tab-title text-[clamp(1.125rem,1.8vw,1.5rem)] leading-tight font-medium tracking-[-0.025em] text-[#214B60]`}
                >
                  {outcome.title}
                </span>

                <span className="tab-indicator" />
              </button>
            );
          })}
        </div>

        {/* =====================================
            POP-UP RESULT PANEL
        ===================================== */}

        <div
          ref={panel}
          id="service-outcome-panel"
          role="tabpanel"
          aria-labelledby={`chapter-${selected.key}`}
          tabIndex={0}
          className="outcome-panel grid min-w-0 gap-6 rounded-b-xl bg-white p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:p-8"
        >
          <div className="panel-glow" aria-hidden="true" />

          {/* Result description */}

          <div className="panel-result relative z-10">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.12em] text-[#0284C7]">
              {selected.result.toUpperCase()}
            </p>

            <p className="max-w-[48ch] text-[13px] leading-7 text-[#647C8A]">
              {selected.description}
            </p>
          </div>

          {/* Related services */}

          <div className="relative z-10 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2">
            {selected.services.map((key, index) => {
              const service = services.find((item) => item.key === key);

              if (!service) return null;

              return (
                <a
                  key={key}
                  href={`#service-${key}`}
                  onClick={() => onSelectService(key)}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                  className="outcome-service-card group flex min-h-24 min-w-0 flex-col justify-between gap-4 rounded-xl border border-[#E1EBEF] bg-[#F8FBFD] p-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0284C7]"
                >
                  <span className="service-card-label text-[9px] text-[#8AA0AB]">
                    YOUR STARTING POINT
                  </span>

                  <span className="flex items-center justify-between gap-3 text-sm font-semibold text-[#2D6479]">
                    <span className="service-card-title">
                      {service.title}
                    </span>

                    <span className="service-card-arrow shrink-0">
                      <Arrow diagonal className="size-4" />
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
