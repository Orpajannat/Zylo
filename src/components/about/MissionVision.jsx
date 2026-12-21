
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

/* ---------- Animation data ---------- */
const N = 24;

const rand = (s) => {
  const x = Math.sin(s * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const TAU = Math.PI * 2;

const SCATTER = Array.from({ length: N }, (_, i) => ({
  x: (rand(i + 1) - 0.5) * 640,
  y: (rand(i + 50) - 0.5) * 640,
}));

const RADII = [46, 88, 130];

const TARGET = Array.from({ length: N }, (_, i) => {
  const ring = Math.floor(i / 8);
  const a = ((i % 8) / 8) * TAU + ring * 0.45;

  return {
    x: Math.cos(a) * RADII[ring],
    y: Math.sin(a) * RADII[ring],
  };
});

const VISION = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);

  return {
    x: -270 + t * 540,
    y: 100 - t * 200 + Math.sin(i * 0.9) * 38 + (rand(i + 9) - 0.5) * 36,
  };
});

const WEB = VISION.map((p, i) =>
  `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
).join(" ");

const FLIGHT = "M-270 118 C-120 90, 20 10, 270 -120";

const MISSION_HEAD = ["Smarter", "decisions,", "efficient", "operations."];
const VISION_HEAD = ["A", "trusted", "partner", "for", "digital", "transformation."];

const MISSION_TAGS = ["Data", "Automation", "Connected enterprise systems"];
const VISION_TAGS = ["Emerging markets", "Global markets", "Sustainable scale"];

/* ---------- Animated heading ---------- */
function Words({ words, cls }) {
  return (
    <>
      {words.map((word) => (
        <span
          key={word}
          className="mr-[0.24em] inline-block max-w-full overflow-hidden align-bottom pb-[0.08em]"
        >
          <span className={`${cls} inline-block max-w-full wrap-break-word will-change-transform`}>
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

/* ---------- Tags ---------- */
function Tags({ tags, cls }) {
  return (
    <ul className="mt-4 flex min-w-0 flex-wrap gap-2 sm:gap-2.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`${cls} max-w-full rounded-full border border-[#8dbbea]/30 bg-white/5 px-3 py-1 text-[11px] leading-4 text-[#8dbbea] backdrop-blur sm:px-3.5 sm:text-xs`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Icons ---------- */
const TargetIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </svg>
);

const RocketIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-6"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M14.5 3.5c3-.6 5.6-.3 6 .1.4.4.7 3 .1 6-.4 2-1.6 3.7-3.2 5.1l-.6 3.6-3.3 1.9-1-3.7-3.8-3.8-3.7-1 1.9-3.3 3.6-.6c1.4-1.6 3.1-2.8 5-3.3Zm2.3 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM4.6 16.6c1-.1 2 .3 2.7 1 .7.7 1.1 1.7 1 2.7-1.8.5-3.5.5-4.8.2-.3-1.3-.3-3 .1-3.9Z" />
  </svg>
);

/* ---------- Main component ---------- */
export default function MissionVision() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const section = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let ctx;
    let disposed = false;

    const rebuild = () => {
      if (disposed) return;

      ctx?.revert();

      ctx = gsap.context(() => {
        const q = gsap.utils.selector(root);

        const dots = q(".dot");
        const rings = q(".ring");

        const mWords = q(".m-word");
        const vWords = q(".v-word");

        const mFade = q(".m-fade");
        const vFade = q(".v-fade");

        const flight = section.querySelector(".flight");

        /* Reduced motion */
        if (reducedMotion.matches) {
          gsap.set([mWords, vWords], { yPercent: 0 });
          gsap.set([mFade, vFade], { autoAlpha: 1, y: 0 });

          gsap.set(".m-panel, .v-panel", {
            clearProps: "all",
            autoAlpha: 1,
            y: 0,
          });

          gsap.set(".rocket, .core-pulse", { opacity: 0 });

          dots.forEach((dot, i) => gsap.set(dot, TARGET[i]));

          gsap.set(rings, { strokeDashoffset: 0 });
          gsap.set(".web", { strokeDashoffset: 0 });
          gsap.set(".bar", { scaleX: 1 });

          return;
        }

        /* Initial positions */
        gsap.set(dots, { opacity: 0 });

        dots.forEach((dot, i) => gsap.set(dot, SCATTER[i]));

        gsap.set(rings, {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          svgOrigin: "0 0",
          smoothOrigin: false,
          strokeDashoffset: 1,
        });

        gsap.set(".web, .trail", { strokeDashoffset: 1 });

        gsap.set(".core", {
          x: 0,
          y: 0,
          scale: 1,
          attr: { r: 0 },
          svgOrigin: "0 0",
          smoothOrigin: false,
          opacity: 1,
        });

        gsap.set(".rocket", {
          opacity: 0,
          x: 0,
          y: 0,
          rotation: 0,
        });

        gsap.set(".core-pulse", { opacity: 0 });

        gsap.set([mWords, vWords], { yPercent: 115 });
        gsap.set([mFade, vFade], { autoAlpha: 0, y: 20 });

        gsap.set(".m-panel", { autoAlpha: 1, y: 0 });
        gsap.set(".v-panel", { autoAlpha: 0, y: 24 });

        gsap.set(".lab-m", { opacity: 1 });
        gsap.set(".lab-v", { opacity: 0.35 });

        gsap.set(".bar", {
          scaleX: 0,
          transformOrigin: "left center",
        });

        /* ---------- Automatic timeline ---------- */
        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          repeat: -1,
          yoyo: true,
          repeatDelay: 0.55,
        });

        /* Mission heading */
        timeline.to(
          mWords,
          {
            yPercent: 0,
            stagger: 0.08,
            duration: 0.55,
            ease: "power4.out",
          },
          0.05
        );

        timeline.to(
          mFade,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: "power2.out",
          },
          0.45
        );

        /* Data points gather */
        dots.forEach((dot, i) => {
          timeline.to(
            dot,
            { opacity: 1, duration: 0.25 },
            0.05 + i * 0.008
          );

          timeline.to(
            dot,
            { ...TARGET[i], duration: 1.05 },
            0.2 + i * 0.018
          );
        });

        /* Target rings */
        timeline.to(
          rings,
          {
            strokeDashoffset: 0,
            stagger: 0.14,
            duration: 0.65,
            ease: "power2.out",
          },
          0.75
        );

        timeline.to(
          ".core",
          {
            attr: { r: 12 },
            duration: 0.55,
            ease: "back.out(2.4)",
          },
          1.15
        );

        timeline.fromTo(
          ".core-pulse",
          {
            x: 0,
            y: 0,
            scale: 1,
            attr: { r: 12 },
            opacity: 0.55,
            svgOrigin: "0 0",
            smoothOrigin: false,
          },
          {
            attr: { r: 31.2 },
            opacity: 0,
            duration: 0.65,
            ease: "power1.out",
          },
          1.35
        );

        /* Mission disappears */
        timeline.to(
          ".m-panel",
          {
            autoAlpha: 0,
            y: -35,
            duration: 0.4,
            ease: "power2.in",
          },
          1.95
        );

        timeline.to(
          ".lab-m",
          { opacity: 0.35, duration: 0.25 },
          1.95
        );

        /* Data points form a network */
        dots.forEach((dot, i) => {
          timeline.to(
            dot,
            { ...VISION[i], duration: 1.05 },
            2.1 + i * 0.018
          );
        });

        timeline.to(
          rings,
          {
            scale: 2.05,
            opacity: 0.16,
            svgOrigin: "0 0",
            smoothOrigin: false,
            stagger: 0.06,
            duration: 1.05,
          },
          2.1
        );

        timeline.to(
          ".core",
          {
            attr: { r: 4.8 },
            opacity: 0.6,
            duration: 0.7,
          },
          2.1
        );

        /* Vision appears */
        timeline.to(
          ".v-panel",
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          2.35
        );

        timeline.to(
          ".lab-v",
          { opacity: 1, duration: 0.25 },
          2.35
        );

        timeline.to(
          vWords,
          {
            yPercent: 0,
            stagger: 0.07,
            duration: 0.55,
            ease: "power4.out",
          },
          2.4
        );

        timeline.to(
          vFade,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: "power2.out",
          },
          2.8
        );

        /* Network lines */
        timeline.to(
          ".web",
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "none",
          },
          3
        );

        /* Rocket animation */
        const pathLength = flight.getTotalLength();
        const progress = { value: 0 };

        timeline.set(".rocket", { opacity: 1 }, 3.45);

        timeline.to(
          ".trail",
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "power2.inOut",
          },
          3.45
        );

        timeline.to(
          progress,
          {
            value: 1,
            duration: 0.9,
            ease: "power2.inOut",

            onUpdate: () => {
              const point = flight.getPointAtLength(
                progress.value * pathLength
              );

              const nextPoint = flight.getPointAtLength(
                Math.min(pathLength, progress.value * pathLength + 2)
              );

              const angle =
                (Math.atan2(
                  nextPoint.y - point.y,
                  nextPoint.x - point.x
                ) *
                  180) /
                  Math.PI +
                90;

              gsap.set(".rocket", {
                x: point.x,
                y: point.y,
                rotation: angle,
                svgOrigin: "0 0",
              });
            },
          },
          3.45
        );

        /* Progress bar */
        timeline.fromTo(
          ".bar",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 4.5,
            ease: "none",
          },
          0
        );

        /* Continuous background motion */
        gsap.to(".halo", {
          rotation: 360,
          svgOrigin: "0 0",
          duration: 32,
          repeat: -1,
          ease: "none",
        });

        gsap.to(".stage-wrap", {
          y: -9,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, root);
    };

    const queueRebuild = () => {
      rebuild();
    };

    rebuild();

    window.addEventListener("resize", queueRebuild);
    reducedMotion.addEventListener("change", queueRebuild);

    return () => {
      disposed = true;

      window.removeEventListener("resize", queueRebuild);
      reducedMotion.removeEventListener("change", queueRebuild);

      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="mission-vision"
      className={`${body.className} relative isolate h-[min(680px,calc(100svh_-_var(--mv-header,80px)))] min-h-[560px] w-full overflow-hidden bg-[#07162b] text-white`}
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(141,187,234,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(141,187,234,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 70% 50%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 70% 50%, black 30%, transparent 75%)",
        }}
      />

      <div className="pointer-events-none absolute -left-40 top-1/3 size-[32rem] rounded-full bg-[#1a4f8b]/30 blur-[120px]" />

      {/* Animated illustration */}
      <div className="stage-wrap pointer-events-none absolute inset-0 flex items-center justify-center px-4 opacity-25 lg:left-[43%] lg:px-5 lg:opacity-100">
        <svg
          viewBox="-300 -300 600 600"
          className="w-full max-w-[min(78vw,58svh)] overflow-visible lg:max-w-[min(43vw,58svh)]"
          role="img"
          aria-label="Data points gather into a target and then form a connected network"
        >
          <g className="halo" opacity="0.35">
            <circle
              r="285"
              fill="none"
              stroke="#8dbbea"
              strokeWidth="0.6"
              strokeDasharray="2 9"
            />
          </g>

          {RADII.map((r) => (
            <circle
              key={r}
              className="ring"
              r={r}
              pathLength={1}
              strokeDasharray={1}
              fill="none"
              stroke="#8dbbea"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          ))}

          <path
            className="web"
            d={WEB}
            pathLength={1}
            strokeDasharray={1}
            fill="none"
            stroke="#8dbbea"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          <path className="flight" d={FLIGHT} fill="none" stroke="none" />

          <path
            className="trail"
            d={FLIGHT}
            pathLength={1}
            strokeDasharray={1}
            fill="none"
            stroke="#f5a524"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <circle className="core-pulse" r="12" fill="#f5a524" opacity="0.5" />
          <circle className="core" r="12" fill="#f5a524" />

          {Array.from({ length: N }, (_, i) => (
            <circle
              key={i}
              className="dot"
              r={i % 6 === 0 ? 5 : 3.5}
              fill={i % 6 === 0 ? "#f5a524" : "#8dbbea"}
            />
          ))}

          <g className="rocket">
            <path d="M0 -15 L8 9 L0 5 L-8 9 Z" fill="#fff" />
            <circle cy="-3" r="2.4" fill="#1a4f8b" />
          </g>
        </svg>
      </div>

      {/* Content container: full max-w-7xl width */}
      <div
        data-mv-copy
        className="relative z-10 mx-auto grid h-full w-full max-w-7xl items-center px-5 pt-6 pb-16 sm:px-8 sm:pt-7 sm:pb-16 lg:grid-cols-[1fr_1fr] lg:px-12"
      >
        <div
          data-mv-panels
          className="grid w-full min-w-0 max-w-xl lg:pr-10 [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:min-w-0"
        >
          {/* Mission */}
          <article className="panel m-panel" aria-labelledby="mission-title">
            <div className="m-fade flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a4f8b] text-white shadow-[0_0_0_8px_rgb(26_79_139/0.25)] sm:size-12">
                <TargetIcon />
              </span>

              <h2
                id="mission-title"
                className={`${display.className} text-lg text-[#8dbbea] sm:text-xl`}
              >
                Our Mission
              </h2>
            </div>

            <p
              className={`mt-4 ${display.className} text-[clamp(1.8rem,4vw,3.35rem)] font-semibold leading-[1.04] tracking-tight sm:mt-5`}
            >
              <Words words={MISSION_HEAD} cls="m-word" />
            </p>

            <p className="m-fade mt-4 max-w-sm text-sm leading-relaxed text-[#eef2f7]/80 sm:text-base">
              To enable smarter decision-making and efficient operations
              through data, automation, and connected enterprise systems.
            </p>

            <Tags tags={MISSION_TAGS} cls="m-fade" />
          </article>

          {/* Vision */}
          <article className="panel v-panel" aria-labelledby="vision-title">
            <div className="v-fade flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1a4f8b] text-white shadow-[0_0_0_8px_rgb(26_79_139/0.25)] sm:size-12">
                <RocketIcon />
              </span>

              <h2
                id="vision-title"
                className={`${display.className} text-lg text-[#8dbbea] sm:text-xl`}
              >
                Our Vision
              </h2>
            </div>

            <p
              className={`mt-4 ${display.className} text-[clamp(1.7rem,3.8vw,3.1rem)] font-semibold leading-[1.04] tracking-tight sm:mt-5`}
            >
              <Words words={VISION_HEAD} cls="v-word" />
            </p>

            <p className="v-fade mt-4 max-w-sm text-sm leading-relaxed text-[#eef2f7]/80 sm:text-base">
              To become a trusted digital transformation partner for
              organizations in emerging and global markets—helping them scale
              sustainably through technology, analytics, and innovation.
            </p>

            <Tags tags={VISION_TAGS} cls="v-fade" />
          </article>
        </div>
      </div>

      {/* Progress rail */}
      <div className="absolute inset-x-0 bottom-5 z-10 sm:bottom-6">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 text-xs sm:gap-5 sm:px-8 sm:text-sm lg:px-12">
          <span className="lab-m">Mission</span>

          <span className="relative block h-px w-24 overflow-hidden bg-white/20 sm:w-32">
            <span className="bar absolute inset-0 origin-left bg-[#f5a524]" />
          </span>

          <span className="lab-v">Vision</span>
        </div>
      </div>
    </section>
  );
}
