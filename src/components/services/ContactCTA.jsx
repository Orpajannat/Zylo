
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Arrow, containerClass, Eyebrow } from "./ServicesUI";

export default function ContactCTA({ displayClass }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll("[data-cta-reveal]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("cta-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cta-visible");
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
      id="service-contact"
      aria-labelledby="service-contact-heading"
      className="cta-section relative isolate overflow-hidden bg-[#f1f7fa] py-16 sm:py-20 lg:py-24"
    >
      {/* Continuously moving outer lights */}
      <div className="cta-background-orb cta-background-orb-one" />
      <div className="cta-background-orb cta-background-orb-two" />

      <div className={`${containerClass} relative z-10`}>
        <div className="cta-panel relative isolate overflow-hidden rounded-[1.75rem] bg-[#dceff5] p-6 sm:rounded-[2rem] sm:p-9 lg:p-12">

          {/* Continuous background animation */}
          <div className="cta-orb cta-orb-one" />
          <div className="cta-orb cta-orb-two" />
          <div className="cta-orb cta-orb-three" />

          {/* Rotating rings */}
          <div className="cta-rotating-ring" aria-hidden="true">
            <div className="cta-ring-inner" />
          </div>

          <div className="cta-rotating-ring cta-rotating-ring-two" aria-hidden="true">
            <div className="cta-ring-inner" />
          </div>

          {/* Moving light beams */}
          <div className="cta-light-beam" />
          <div className="cta-light-beam cta-light-beam-two" />

          {/* Floating particles */}
          <div className="cta-particle cta-particle-one" />
          <div className="cta-particle cta-particle-two" />
          <div className="cta-particle cta-particle-three" />
          <div className="cta-particle cta-particle-four" />

          {/* Content */}
          <div className="relative z-10 grid min-w-0 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">

            <div data-cta-reveal>
              <Eyebrow>Your next move</Eyebrow>

              <h2
                id="service-contact-heading"
                className={`${displayClass} mt-5 max-w-[19ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.05] font-medium tracking-[-0.055em]`}
              >
                Big possibilities.
                <br />
                <span className="cta-heading-highlight">
                  Let&apos;s make a start.
                </span>
              </h2>

              <div className="cta-heading-line mt-7 h-[3px] w-24 rounded-full" />
            </div>

            <div data-cta-reveal className="cta-content">
              <p className="max-w-[42ch] text-sm leading-7 text-[#567b87]">
                Tell us about your goals, your current systems, and what&apos;s
                getting in the way. We&apos;ll help you find a practical first
                step.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/contact#contact-form"
                  className="cta-primary-button group inline-flex min-h-12 items-center gap-5 rounded-full bg-[#143e50] px-6 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167b95]"
                >
                  <span>Start a conversation</span>
                  <span className="cta-button-icon">
                    <Arrow diagonal className="size-4" />
                  </span>
                </Link>

                <Link
                  href="/case-studies"
                  className="cta-secondary-link inline-flex min-h-11 items-center gap-2 rounded-md text-xs font-semibold text-[#356b7d] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#167b95]"
                >
                  See our work
                  <Arrow className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Continuously animated bottom line */}
          <div className="cta-bottom-line" />
        </div>
      </div>

      <style jsx>{`
        .cta-section {
          isolation: isolate;
        }

        /* Outer background lights */
        .cta-background-orb {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          filter: blur(85px);
          pointer-events: none;
          will-change: transform;
        }

        .cta-background-orb-one {
          width: 300px;
          height: 300px;
          top: -100px;
          left: -80px;
          background: rgba(74, 171, 197, 0.24);
          animation: outerFloatOne 8s ease-in-out infinite alternate;
        }

        .cta-background-orb-two {
          width: 300px;
          height: 300px;
          right: -100px;
          bottom: -100px;
          background: rgba(35, 105, 160, 0.2);
          animation: outerFloatTwo 10s ease-in-out infinite alternate;
        }

        @keyframes outerFloatOne {
          0% {
            transform: translate(0, 0) scale(0.8);
          }
          50% {
            transform: translate(100px, 80px) scale(1.3);
          }
          100% {
            transform: translate(40px, 160px) scale(1);
          }
        }

        @keyframes outerFloatTwo {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(-120px, -100px) scale(1.35);
          }
        }

        /* CTA panel */
        .cta-panel {
          box-shadow:
            0 25px 70px rgba(22, 66, 91, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        /* Large animated orbs */
        .cta-orb {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(45px);
          will-change: transform;
        }

        .cta-orb-one {
          width: 320px;
          height: 320px;
          top: -160px;
          right: 0;
          background: rgba(65, 171, 209, 0.38);
          animation: orbOne 7s ease-in-out infinite alternate;
        }

        .cta-orb-two {
          width: 280px;
          height: 280px;
          right: 15%;
          bottom: -170px;
          background: rgba(40, 105, 167, 0.3);
          animation: orbTwo 9s ease-in-out infinite alternate;
        }

        .cta-orb-three {
          width: 220px;
          height: 220px;
          left: 30%;
          top: 30%;
          background: rgba(111, 204, 225, 0.32);
          animation: orbThree 6s ease-in-out infinite alternate;
        }

        @keyframes orbOne {
          0% {
            transform: translate(0, 0) scale(0.75);
          }
          50% {
            transform: translate(-130px, 100px) scale(1.35);
          }
          100% {
            transform: translate(-50px, 190px) scale(0.95);
          }
        }

        @keyframes orbTwo {
          0% {
            transform: translate(0, 0) scale(0.9);
          }
          100% {
            transform: translate(-160px, -110px) scale(1.4);
          }
        }

        @keyframes orbThree {
          0% {
            transform: translate(-90px, 60px) scale(0.8);
          }
          100% {
            transform: translate(110px, -80px) scale(1.35);
          }
        }

        /* Rotating rings */
        .cta-rotating-ring {
          position: absolute;
          z-index: -1;
          width: 480px;
          height: 480px;
          right: -100px;
          top: -230px;
          border: 1px solid rgba(56, 139, 166, 0.3);
          border-radius: 50%;
          pointer-events: none;
          animation: rotateRing 18s linear infinite;
        }

        .cta-rotating-ring::before,
        .cta-rotating-ring::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(56, 139, 166, 0.2);
          border-radius: 50%;
        }

        .cta-rotating-ring::before {
          inset: 30px;
        }

        .cta-rotating-ring::after {
          inset: 65px;
        }

        .cta-rotating-ring-two {
          width: 340px;
          height: 340px;
          right: 5%;
          top: -150px;
          animation-duration: 12s;
          animation-direction: reverse;
        }

        .cta-ring-inner {
          position: absolute;
          top: 45px;
          left: 50%;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: #45b5d5;
          box-shadow:
            0 0 12px #55b9d4,
            0 0 30px rgba(85, 185, 212, 0.8);
        }

        @keyframes rotateRing {
          to {
            transform: rotate(360deg);
          }
        }

        /* Moving light beams */
        .cta-light-beam {
          position: absolute;
          z-index: -1;
          top: -40%;
          left: -50%;
          width: 35%;
          height: 180%;
          transform: rotate(25deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.08),
            rgba(255, 255, 255, 0.65),
            rgba(255, 255, 255, 0.08),
            transparent
          );
          filter: blur(7px);
          pointer-events: none;
          animation: beamSweep 7s ease-in-out infinite;
        }

        .cta-light-beam-two {
          width: 20%;
          opacity: 0.5;
          animation: beamSweepTwo 11s ease-in-out infinite;
        }

        @keyframes beamSweep {
          0% {
            left: -50%;
          }
          55%,
          100% {
            left: 120%;
          }
        }

        @keyframes beamSweepTwo {
          0% {
            left: -40%;
          }
          55%,
          100% {
            left: 130%;
          }
        }

        /* Floating particles */
        .cta-particle {
          position: absolute;
          z-index: 0;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #55bad8;
          box-shadow:
            0 0 12px #55bad8,
            0 0 28px rgba(57, 174, 214, 0.7);
          pointer-events: none;
          animation: particleFloat 5s ease-in-out infinite;
        }

        .cta-particle-one {
          top: 22%;
          left: 12%;
        }

        .cta-particle-two {
          top: 70%;
          left: 42%;
          animation-delay: -2s;
        }

        .cta-particle-three {
          top: 25%;
          right: 22%;
          animation-delay: -3s;
        }

        .cta-particle-four {
          right: 12%;
          bottom: 18%;
          animation-delay: -1s;
        }

        @keyframes particleFloat {
          0%,
          100% {
            transform: translate(0, 15px) scale(0.7);
            opacity: 0.35;
          }
          50% {
            transform: translate(25px, -40px) scale(1.4);
            opacity: 1;
          }
        }

        /* Heading shine */
        .cta-heading-highlight {
          display: inline-block;
          background: linear-gradient(
            100deg,
            #286b83 5%,
            #62b8d2 30%,
            #d1f7ff 48%,
            #286b83 70%,
            #286b83 100%
          );
          background-size: 250% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: headingShine 3s linear infinite;
        }

        @keyframes headingShine {
          to {
            background-position: 250% center;
          }
        }

        /* Animated underline */
        .cta-heading-line {
          position: relative;
          overflow: hidden;
          background: linear-gradient(90deg, #286b83, #79d8ee);
          animation: underlineGlow 1.5s ease-in-out infinite alternate;
        }

        .cta-heading-line::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 40%;
          background: #d8f8ff;
          box-shadow: 0 0 15px #48b9d6;
          animation: underlineMove 2s ease-in-out infinite alternate;
        }

        @keyframes underlineMove {
          to {
            transform: translateX(160%);
          }
        }

        @keyframes underlineGlow {
          to {
            box-shadow: 0 0 20px rgba(54, 160, 192, 0.7);
          }
        }

        /* Button */
        .cta-primary-button {
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 20px rgba(20, 62, 80, 0.16);
          transition:
            background 0.4s ease,
            box-shadow 0.4s ease;
          animation: buttonFloat 2.8s ease-in-out infinite;
        }

        @keyframes buttonFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .cta-primary-button::before {
          content: "";
          position: absolute;
          top: -50%;
          left: -80%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.4),
            transparent
          );
          animation: buttonShine 3.5s ease-in-out infinite;
        }

        @keyframes buttonShine {
          0%,
          35% {
            left: -80%;
          }
          75%,
          100% {
            left: 140%;
          }
        }

        .cta-primary-button:hover {
          background: #21677a;
          box-shadow:
            0 14px 30px rgba(20, 62, 80, 0.25),
            0 0 25px rgba(65, 171, 209, 0.3);
        }

        .cta-button-icon {
          display: grid;
          place-items: center;
          transition: transform 0.4s ease;
        }

        .cta-primary-button:hover .cta-button-icon {
          transform: translate(4px, -4px);
        }

        .cta-secondary-link {
          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .cta-secondary-link:hover {
          color: #0a536f;
          transform: translateX(5px);
        }

        /* Bottom moving light */
        .cta-bottom-line {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(
            90deg,
            transparent,
            #65c3dc,
            #164f71,
            #65c3dc,
            transparent
          );
          background-size: 200% 100%;
          animation: bottomLineMove 3s linear infinite;
        }

        @keyframes bottomLineMove {
          to {
            background-position: 200% 0;
          }
        }

        /* Scroll entrance */
        [data-cta-reveal] {
          opacity: 0;
          transform: translateY(40px) scale(0.96);
          filter: blur(5px);
          transition:
            opacity 0.9s ease,
            transform 0.9s cubic-bezier(0.16, 1, 0.3, 1),
            filter 0.9s ease;
        }

        [data-cta-reveal].cta-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0);
        }

        .cta-content {
          transition-delay: 150ms;
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .cta-section *,
          .cta-section *::before,
          .cta-section *::after {
            animation: none !important;
            transition: none !important;
          }

          [data-cta-reveal] {
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>
    </section>
  );
}
