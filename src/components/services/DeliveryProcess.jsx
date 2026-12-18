
"use client";

import { useEffect, useRef } from "react";
import { delivery } from "./servicesData";
import { containerClass, Eyebrow } from "./ServicesUI";

export default function DeliveryProcess({ displayClass }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll("[data-delivery-reveal]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) =>
        element.classList.add("delivery-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("delivery-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="service-delivery"
      aria-labelledby="service-delivery-heading"
      className="delivery-section relative isolate scroll-mt-28 overflow-hidden bg-[#061725] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Animated background lights */}
      <div className="delivery-orb delivery-orb-one" />
      <div className="delivery-orb delivery-orb-two" />
      <div className="delivery-orb delivery-orb-three" />

      {/* Moving beam */}
      <div className="delivery-beam" />

      {/* Moving light particles */}
      <div className="delivery-particle delivery-particle-one" />
      <div className="delivery-particle delivery-particle-two" />
      <div className="delivery-particle delivery-particle-three" />
      <div className="delivery-particle delivery-particle-four" />

      <div className={`${containerClass} relative z-10`}>
        {/* Heading */}
        <div
          data-delivery-reveal
          className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16"
        >
          <div>
            <Eyebrow dark>03 / How we get there</Eyebrow>

            <h2
              id="service-delivery-heading"
              className={`${displayClass} mt-5 text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.05em]`}
            >
              Built together.
              <br />
              <span className="delivery-heading-highlight">
                Delivered with clarity.
              </span>
            </h2>
          </div>

          <p className="max-w-[43ch] text-sm leading-7 text-[#a0bdcc] lg:justify-self-end">
            Good technology starts with shared understanding. Our delivery
            framework keeps the conversation connected to the work.
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative mt-14 grid grid-cols-1 gap-10 min-[480px]:grid-cols-2 sm:mt-20 lg:grid-cols-5 lg:gap-7">
          {/* Timeline base */}
          <li
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-5 hidden h-[2px] list-none bg-[#254457] lg:block"
          >
            <span className="delivery-timeline-light" />
            <span className="delivery-timeline-traveller" />
          </li>

          {delivery.map((step, index) => (
            <li
              key={step.title}
              data-delivery-reveal
              style={{ "--step-index": index }}
              className="delivery-step group/step relative min-w-0"
            >
              {/* Number */}
              <div className="delivery-node relative z-10 grid size-11 place-items-center rounded-full border border-[#5595b0] bg-[#0b2b40] font-mono text-xs text-[#b5f0fa]">
                <span className="relative z-10">0{index + 1}</span>
                <span className="delivery-node-ring" />
                <span className="delivery-node-ring delivery-node-ring-two" />
                <span className="delivery-node-glow" />
              </div>

              {/* Content */}
              <div className="delivery-step-content mt-6">
                <h3
                  className={`${displayClass} text-xl font-medium tracking-[-0.025em] text-[#e0f0f6] transition-colors duration-300 group-hover/step:text-[#9deeff]`}
                >
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[27ch] text-xs leading-6 text-[#9ab5c4]">
                  {step.text}
                </p>
              </div>

              {/* Animated underline */}
              <div className="delivery-step-accent relative mt-6 h-[3px] w-10 overflow-hidden rounded-full bg-[#24495e]">
                <span />
              </div>
            </li>
          ))}
        </ol>

        {/* Bottom statement */}
        <p
          data-delivery-reveal
          className="mt-14 border-t border-white/10 pt-6 text-[11px] leading-6 text-[#91adbd] sm:mt-20"
        >
          A clear roadmap. Collaborative delivery. A handover your team can use.
        </p>
      </div>

      <style jsx>{`
        .delivery-section {
          isolation: isolate;
        }

        /* Large moving light orbs */
        .delivery-orb {
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(65px);
          will-change: transform;
        }

        .delivery-orb-one {
          width: 340px;
          height: 340px;
          top: -100px;
          right: -80px;
          background: rgba(0, 139, 194, 0.35);
          animation: orbOne 9s ease-in-out infinite alternate;
        }

        .delivery-orb-two {
          width: 300px;
          height: 300px;
          left: -100px;
          bottom: -100px;
          background: rgba(25, 91, 169, 0.35);
          animation: orbTwo 11s ease-in-out infinite alternate;
        }

        .delivery-orb-three {
          width: 220px;
          height: 220px;
          top: 35%;
          left: 45%;
          background: rgba(45, 183, 224, 0.2);
          animation: orbThree 8s ease-in-out infinite alternate;
        }

        @keyframes orbOne {
          0% {
            transform: translate(0, 0) scale(0.8);
          }
          50% {
            transform: translate(-100px, 100px) scale(1.3);
          }
          100% {
            transform: translate(-40px, 180px) scale(1);
          }
        }

        @keyframes orbTwo {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(120px, -80px) scale(1.35);
          }
          100% {
            transform: translate(200px, -30px) scale(0.85);
          }
        }

        @keyframes orbThree {
          0% {
            transform: translate(-80px, 50px) scale(0.8);
          }
          100% {
            transform: translate(100px, -70px) scale(1.3);
          }
        }

        /* Visible moving beam */
        .delivery-beam {
          position: absolute;
          z-index: -1;
          top: -30%;
          left: -45%;
          width: 38%;
          height: 160%;
          pointer-events: none;
          transform: rotate(20deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(45, 178, 229, 0.025),
            rgba(75, 204, 246, 0.13),
            rgba(75, 204, 246, 0.04),
            transparent
          );
          filter: blur(5px);
          animation: beamMove 9s ease-in-out infinite;
        }

        @keyframes beamMove {
          0% {
            left: -45%;
          }
          45% {
            left: 45%;
          }
          100% {
            left: 125%;
          }
        }

        /* Floating light particles */
        .delivery-particle {
          position: absolute;
          z-index: -1;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #79e4ff;
          box-shadow:
            0 0 10px #48c9f3,
            0 0 25px rgba(72, 201, 243, 0.8);
          pointer-events: none;
          animation: particleFloat 6s ease-in-out infinite;
        }

        .delivery-particle-one {
          top: 25%;
          left: 12%;
        }

        .delivery-particle-two {
          top: 65%;
          left: 35%;
          animation-delay: -2s;
          transform: scale(0.7);
        }

        .delivery-particle-three {
          top: 30%;
          right: 18%;
          animation-delay: -4s;
        }

        .delivery-particle-four {
          right: 40%;
          bottom: 12%;
          animation-delay: -3s;
          transform: scale(0.6);
        }

        @keyframes particleFloat {
          0%,
          100% {
            opacity: 0.3;
            translate: 0 15px;
          }
          50% {
            opacity: 1;
            translate: 20px -35px;
          }
        }

        /* Heading shine */
        .delivery-heading-highlight {
          display: inline-block;
          background: linear-gradient(
            100deg,
            #6ccce5 5%,
            #d7f9ff 45%,
            #6ccce5 85%
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 3.5s linear infinite;
        }

        @keyframes textShine {
          to {
            background-position: 200% center;
          }
        }

        /* Timeline travelling light */
        .delivery-timeline-light {
          position: absolute;
          inset: 0;
          width: 100%;
          transform: scaleX(0);
          transform-origin: left;
          background: linear-gradient(
            90deg,
            #1688b4,
            #a5efff,
            #1688b4
          );
          box-shadow: 0 0 15px #3dbde8;
          animation: timelineFill 2.5s ease-out forwards;
        }

        .delivery-timeline-traveller {
          position: absolute;
          top: 50%;
          left: 0;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #d7f9ff;
          box-shadow:
            0 0 8px #fff,
            0 0 18px #5dd8ff,
            0 0 35px #159ed2;
          transform: translate(-50%, -50%);
          animation: timelineTravel 5s ease-in-out infinite;
        }

        @keyframes timelineFill {
          to {
            transform: scaleX(1);
          }
        }

        @keyframes timelineTravel {
          0% {
            left: 0%;
          }
          100% {
            left: 100%;
          }
        }

        /* Scroll reveal */
        [data-delivery-reveal] {
          opacity: 0;
          transform: translateY(45px) scale(0.94);
          filter: blur(6px);
          transition:
            opacity 0.9s ease,
            transform 0.9s cubic-bezier(0.16, 1, 0.3, 1),
            filter 0.9s ease;
        }

        [data-delivery-reveal].delivery-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0);
        }

        .delivery-step.delivery-visible {
          transition-delay: calc(var(--step-index) * 130ms);
        }

        /* Number circles */
        .delivery-node {
          box-shadow: 0 0 0 6px rgba(76, 194, 228, 0.07);
          transition:
            transform 0.45s ease,
            background 0.45s ease,
            border-color 0.45s ease,
            box-shadow 0.45s ease;
        }

        .delivery-node-ring {
          position: absolute;
          inset: -5px;
          border: 1px solid rgba(126, 223, 248, 0.8);
          border-radius: 50%;
          animation: ringPulse 2.5s ease-out infinite;
        }

        .delivery-node-ring-two {
          animation-delay: 1.25s;
        }

        .delivery-node-glow {
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: rgba(60, 188, 230, 0.22);
          animation: circleGlow 1.8s ease-in-out infinite;
        }

        @keyframes ringPulse {
          0% {
            transform: scale(0.85);
            opacity: 0.95;
          }
          100% {
            transform: scale(1.9);
            opacity: 0;
          }
        }

        @keyframes circleGlow {
          0%,
          100% {
            transform: scale(0.85);
            opacity: 0.25;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.9;
          }
        }

        /* Step hover */
        .delivery-step {
          transition: transform 0.45s ease;
        }

        .delivery-step:hover {
          transform: translateY(-10px);
        }

        .delivery-step:hover .delivery-node {
          transform: scale(1.18);
          color: #082337;
          border-color: #c2f6ff;
          background: #9deeff;
          box-shadow:
            0 0 0 8px rgba(106, 199, 224, 0.12),
            0 0 35px rgba(75, 204, 246, 0.55);
        }

        .delivery-step-accent {
          transition:
            width 0.5s ease,
            box-shadow 0.5s ease;
        }

        .delivery-step-accent span {
          display: block;
          width: 35%;
          height: 100%;
          border-radius: inherit;
          background: #a5efff;
          box-shadow: 0 0 12px #48c9f3;
          animation: accentTravel 2s ease-in-out infinite alternate;
        }

        @keyframes accentTravel {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(180%);
          }
        }

        .delivery-step:hover .delivery-step-accent {
          width: 75%;
          box-shadow: 0 0 15px rgba(72, 184, 213, 0.6);
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .delivery-section *,
          .delivery-section *::before,
          .delivery-section *::after {
            animation: none !important;
            transition: none !important;
          }

          [data-delivery-reveal] {
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>
    </section>
  );
}
