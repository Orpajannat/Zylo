
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const scenes = [
  {
    label: "Who we are",
    kicker: "The connected enterprise",
    title: ["Your business.", "Working as one."],
    description:
      "At Zylo, we sit at the intersection of ERP, analytics, and automation. Our work goes beyond system deployment—we design solutions that improve visibility, control, and operational efficiency across the organization.",
  },
  {
    label: "Our story",
    kicker: "From insight to impact",
    title: ["It started with data.", "It grew into more."],
    description:
      "We started with analytics and reporting, helping businesses understand their data. Over time, we expanded into full-scale ERP implementations and AI-powered automation, enabling end-to-end transformation from data capture to decision-making.",
  },
  {
    label: "Our focus",
    kicker: "Four disciplines. One direction.",
    title: ["Built to connect.", "Designed to work."],
    focus: [
      "ERP systems that unify business processes",
      "Data platforms that enable informed decisions",
      "AI-driven automation for efficiency gains",
      "Integration services for connected ecosystems",
    ],
  },
  {
    label: "Our world",
    kicker: "Local roots. Global perspective.",
    title: ["Born in Bangladesh.", "Built for the world."],
    description:
      "Founded in 2024 and headquartered in Bangladesh, Zylo works with clients globally, partnering with system integrators and service providers to deliver scalable, business-first digital transformation.",
  },
];

function SceneVisual({ index }) {
  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <circle
        cx="330"
        cy="240"
        r="190"
        fill="#e0f2fe"
        fillOpacity=".7"
      />

      <circle
        cx="330"
        cy="240"
        r="215"
        stroke="#bae6fd"
        strokeDasharray="3 10"
        className="visual-orbit"
      />

      <path
        d="M100 240h460M330 20v440"
        stroke="#bae6fd"
        strokeOpacity=".6"
      />

      {index === 0 && (
        <>
          <g data-visual-part>
            <path
              d="m170 277 150-84 150 84-150 86-150-86Z"
              fill="#bae6fd"
              stroke="#7dd3fc"
            />
            <path
              d="m170 257 150-84 150 84-150 86-150-86Z"
              fill="white"
              stroke="#7dd3fc"
            />
            <path
              d="m170 237 150-84 150 84-150 86-150-86Z"
              fill="#f0f9ff"
              stroke="#38bdf8"
            />
            <path
              d="m259 237 61-35 61 35-61 35-61-35Z"
              fill="#0ea5e9"
            />
            <text
              x="320"
              y="244"
              textAnchor="middle"
              fill="white"
              fontSize="19"
              fontWeight="600"
            >
              ZYLO
            </text>
          </g>

          <g data-visual-part>
            <path
              d="M208 216v-83h-53m277 83v-83h53M320 321v63"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="4 5"
            />
            <circle cx="155" cy="133" r="5" fill="#0ea5e9" />
            <circle cx="485" cy="133" r="5" fill="#0ea5e9" />
            <circle cx="320" cy="384" r="5" fill="#0ea5e9" />
          </g>

          <g
            data-visual-part
            fill="#0369a1"
            fontSize="14"
            fontWeight="500"
            fontFamily="monospace"
          >
            <text x="114" y="112">ERP</text>
            <text x="464" y="112">DATA</text>
            <text x="320" y="416" textAnchor="middle">
              AI + AUTOMATION
            </text>
          </g>
        </>
      )}

      {index === 1 && (
        <>
          <path
            d="M100 338c110 0 110-104 220-104s110-104 220-104"
            stroke="#7dd3fc"
            strokeWidth="3"
          />

          {[
            { x: 150, y: 327, label: "ANALYTICS", n: "01" },
            { x: 325, y: 231, label: "ERP", n: "02" },
            { x: 500, y: 139, label: "AI", n: "03" },
          ].map(({ x, y, label, n }) => (
            <g key={label} data-visual-part>
              <rect
                x={x - 53}
                y={y - 44}
                width="106"
                height="88"
                rx="16"
                fill="white"
                stroke="#7dd3fc"
              />
              <text
                x={x}
                y={y + 3}
                textAnchor="middle"
                fontSize="31"
                fontWeight="500"
                fill="#0ea5e9"
              >
                {n}
              </text>
              <text
                x={x}
                y={y + 70}
                textAnchor="middle"
                fontSize="11"
                letterSpacing="2"
                fill="#0369a1"
                fontFamily="monospace"
              >
                {label}
              </text>
            </g>
          ))}

          <g data-visual-part>
            <path
              d="m530 101 10 29-30 7"
              stroke="#0ea5e9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="115"
              y="100"
              fill="#7dd3fc"
              fontSize="58"
              fontWeight="500"
              letterSpacing="-3"
            >
              2024 →
            </text>
          </g>
        </>
      )}

      {index === 2 && (
        <>
          <path
            d="M224 151h192v178H224zM224 151l192 178m0-178L224 329"
            stroke="#7dd3fc"
            strokeWidth="2"
          />

          {[
            { x: 140, y: 80, label: "ERP", n: "01" },
            { x: 350, y: 80, label: "DATA", n: "02" },
            { x: 140, y: 270, label: "AI", n: "03" },
            { x: 350, y: 270, label: "INTEGRATION", n: "04" },
          ].map(({ x, y, label, n }) => (
            <g data-visual-part key={label}>
              <rect
                x={x}
                y={y}
                width="150"
                height="130"
                rx="18"
                fill="white"
                stroke="#7dd3fc"
              />
              <text
                x={x + 20}
                y={y + 32}
                fill="#7dd3fc"
                fontSize="13"
                fontFamily="monospace"
              >
                {n}
              </text>
              <path
                d={`M${x + 55} ${y + 48}h40v32h-40zM${x + 65} ${y + 38}v10m20-10v10m-20 32v10m20-10v10`}
                stroke="#0ea5e9"
                strokeWidth="2"
              />
              <text
                x={x + 75}
                y={y + 109}
                textAnchor="middle"
                fill="#0369a1"
                fontSize="11"
                letterSpacing="1"
                fontFamily="monospace"
              >
                {label}
              </text>
            </g>
          ))}
        </>
      )}

      {index === 3 && (
        <>
          <g
            data-visual-part
            stroke="#38bdf8"
            strokeWidth="1.5"
          >
            <circle
              cx="320"
              cy="223"
              r="153"
              fill="white"
              fillOpacity=".7"
            />
            <ellipse cx="320" cy="223" rx="76" ry="153" />
            <ellipse cx="320" cy="223" rx="125" ry="153" />
            <ellipse cx="320" cy="223" rx="153" ry="56" />
            <path d="M167 223h306M320 70v306" />
          </g>

          <g data-visual-part>
            <path
              d="M105 290C135 64 499 51 555 225"
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="4 7"
            />
            <circle
              cx="424"
              cy="184"
              r="18"
              fill="#0ea5e9"
              fillOpacity=".13"
            />
            <circle cx="424" cy="184" r="6" fill="#0284c7" />
            <path
              d="M424 184h91v65"
              stroke="#0284c7"
              strokeWidth="1.5"
            />
            <rect
              x="414"
              y="249"
              width="164"
              height="40"
              rx="20"
              fill="white"
              stroke="#7dd3fc"
            />
            <text
              x="496"
              y="274"
              textAnchor="middle"
              fill="#0369a1"
              fontSize="12"
              fontFamily="monospace"
            >
              BANGLADESH
            </text>
            <circle cx="105" cy="290" r="5" fill="#0284c7" />
            <circle cx="555" cy="225" r="5" fill="#0284c7" />
          </g>

          <g data-visual-part>
            <text
              x="150"
              y="432"
              fill="#0284c7"
              fontSize="51"
              fontWeight="500"
              letterSpacing="-2"
            >
              2024
            </text>
            <text
              x="322"
              y="414"
              fill="#0369a1"
              fontSize="12"
              fontFamily="monospace"
            >
              FOUNDED IN BANGLADESH
            </text>
            <text x="322" y="435" fill="#648ca6" fontSize="12">
              Working with clients globally.
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

export default function WhoWeAre() {
  const root = useRef(null);
  const navigate = useRef(null);

  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;

    const panels = [
      ...section.querySelectorAll("[data-story-panel]"),
    ];

    const buttons = [
      ...section.querySelectorAll("[data-story-step]"),
    ];

    const progress = section.querySelector(
      "[data-story-progress]"
    );

    const counter = section.querySelector(
      "[data-story-counter]"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let activeIndex = 0;
    let autoplay;
    let manualAnimation;

    const setActive = (index) => {
      activeIndex = index;

      section.dataset.scene = String(index);
      counter.textContent = `0${index + 1}`;

      panels.forEach((panel, i) => {
        const isActive = i === index;

        panel.inert = !isActive;
        panel.setAttribute(
          "aria-hidden",
          String(!isActive)
        );
      });

      buttons.forEach((button, i) => {
        const isActive = i === index;

        button.dataset.active = String(isActive);

        if (isActive) {
          button.setAttribute("aria-current", "step");
        } else {
          button.removeAttribute("aria-current");
        }
      });
    };

    gsap.set(panels, {
      autoAlpha: 0,
      y: 20,
    });

    gsap.set(panels[0], {
      autoAlpha: 1,
      y: 0,
    });

    gsap.set(progress, {
      scaleX: 0,
      transformOrigin: "left center",
    });

    setActive(0);

    if (!reducedMotion) {
      autoplay = gsap.timeline({
        repeat: -1,
        paused: true,
      });

      scenes.forEach((scene, index) => {
        const currentPanel = panels[index];
        const nextIndex = (index + 1) % scenes.length;
        const nextPanel = panels[nextIndex];

        const visualParts = currentPanel.querySelectorAll(
          "[data-visual-part]"
        );

        autoplay.addLabel(`scene${index}`);

        autoplay.call(() => {
          setActive(index);
        });

        // Scene enters smoothly.
        autoplay.fromTo(
          currentPanel,
          {
            autoAlpha: 0,
            y: 24,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          }
        );

        // Illustration elements enter.
        autoplay.fromTo(
          visualParts,
          {
            y: 20,
            opacity: 0,
            scale: 0.96,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: "power2.out",
          },
          "<0.05"
        );

        // Progress bar fills during the scene.
        autoplay.fromTo(
          progress,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 2,
            ease: "none",
          },
          "<"
        );

        // Short content display time.
        autoplay.to({}, {
          duration: 1.7,
        });

        // Current scene exits.
        autoplay.to(currentPanel, {
          autoAlpha: 0,
          y: -15,
          duration: 0.3,
          ease: "power2.inOut",
        });

        // Prepare next scene.
        autoplay.set(nextPanel, {
          autoAlpha: 0,
          y: 24,
        });
      });

      autoplay.play();
    }

    // Manual navigation.
    navigate.current = (index) => {
      if (index === activeIndex) return;

      if (reducedMotion) {
        gsap.set(panels, {
          autoAlpha: 0,
          y: 0,
        });

        gsap.set(panels[index], {
          autoAlpha: 1,
          y: 0,
        });

        gsap.set(progress, {
          scaleX: 0,
        });

        setActive(index);
        return;
      }

      autoplay.pause();
      manualAnimation?.kill();

      const targetPanel = panels[index];
      const targetVisuals = targetPanel.querySelectorAll(
        "[data-visual-part]"
      );

      manualAnimation = gsap.timeline({
        onComplete: () => {
          autoplay.seek(`scene${index}`, true);
          autoplay.play();
        },
      });

      manualAnimation.to(panels, {
        autoAlpha: 0,
        y: -12,
        duration: 0.25,
        ease: "power2.inOut",
      });

      manualAnimation.set(targetPanel, {
        autoAlpha: 1,
        y: 0,
      });

      manualAnimation.fromTo(
        targetVisuals,
        {
          y: 20,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
        }
      );

      manualAnimation.set(progress, {
        scaleX: 0,
      });

      setActive(index);
    };

    // Pause autoplay when the browser tab is hidden.
    const handleVisibility = () => {
      if (!autoplay) return;

      if (document.hidden) {
        autoplay.pause();
      } else {
        autoplay.play();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      autoplay?.kill();
      manualAnimation?.kill();

      gsap.killTweensOf(panels);
      gsap.killTweensOf(progress);

      navigate.current = null;
    };
  }, []);

  return (
    <section
      ref={root}
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      data-scene="0"
      className="group/story relative scroll-mt-24 border-y border-sky-100 bg-white font-sans text-sky-950"
    >
      <h2 id="who-we-are-heading" className="sr-only">
        Who we are
      </h2>

      <div className="story-stage relative isolate flex min-h-[calc(100svh_-_80px)] flex-col overflow-hidden bg-white">

        {/* Background gradient */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_45%,#dff3ff_0%,#f0f9ff_30%,white_68%)]"
          aria-hidden="true"
        />

        {/* Background image */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-3/5 opacity-[.12] [mask-image:linear-gradient(to_right,transparent,black)]"
          aria-hidden="true"
        >
          <Image
            src="/image/about-who-we-are.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Continuous animated background lights */}
        <div className="story-glow story-glow-one" />
        <div className="story-glow story-glow-two" />
        <div className="story-glow story-glow-three" />

        {/* Moving light beam */}
        <div className="story-light-beam" />
        <div className="story-light-beam story-light-beam-two" />

        {/* Floating particles */}
        <div className="story-particle story-particle-one" />
        <div className="story-particle story-particle-two" />
        <div className="story-particle story-particle-three" />
        <div className="story-particle story-particle-four" />

        {/* Top header */}
        <div className="relative z-10 mx-auto flex w-[calc(100%_-_40px)] max-w-[1440px] items-center justify-between gap-4 border-b border-sky-100 py-4 sm:w-[calc(100%_-_64px)] sm:py-5 lg:w-[calc(100%_-_112px)]">
          <p className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[.18em] text-sky-700 uppercase">
            <span className="story-status-dot size-2 rounded-full bg-sky-400" />
            Inside Zylo
            <span className="hidden font-normal tracking-normal text-sky-400 sm:inline">
              / Who we are
            </span>
          </p>

          <p
            className="font-mono text-[10px] tracking-[.13em] text-sky-400"
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              data-story-counter
              className="text-sky-700"
            >
              01
            </span>{" "}
            / 04
          </p>
        </div>

        {/* Changing content */}
        <div className="relative z-10 mx-auto grid w-[calc(100%_-_40px)] max-w-[1440px] flex-1 items-center py-8 sm:w-[calc(100%_-_64px)] sm:py-10 lg:w-[calc(100%_-_112px)]">
          {scenes.map(
            ({ label, kicker, title, description, focus }, index) => (
              <article
                key={label}
                id={`zylo-story-${index}`}
                data-story-panel
                aria-hidden={index !== 0}
                inert={index !== 0}
                aria-labelledby={`zylo-story-title-${index}`}
                className={`col-start-1 row-start-1 grid min-w-0 items-center gap-5 md:grid-cols-[1fr_1fr] md:gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14 ${
                  index === 0 ? "" : "invisible opacity-0"
                }`}
              >
                <div className="min-w-0">
                  <p className="mb-3 text-[9px] font-semibold tracking-[.16em] text-sky-600 uppercase sm:mb-5 sm:text-[10px]">
                    {kicker}
                  </p>

                  <h3
                    id={`zylo-story-title-${index}`}
                    className="story-heading text-[clamp(28px,7.5vw,42px)] leading-[1.05] font-medium tracking-[-.055em] md:text-[clamp(34px,4.4vw,70px)]"
                  >
                    {title[0]}
                    <br />
                    <span>{title[1]}</span>
                  </h3>

                  {description && (
                    <p className="mt-4 max-w-[540px] text-[12px] leading-[1.8] text-[#52758b] sm:mt-6 sm:text-sm sm:leading-[1.9] lg:text-[15px]">
                      {description}
                    </p>
                  )}

                  {focus && (
                    <ul className="mt-4 max-w-[540px] space-y-2 sm:mt-6 sm:space-y-3">
                      {focus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-5 text-[#52758b] sm:text-sm sm:leading-6"
                        >
                          <svg
                            className="mt-1 size-3.5 shrink-0 text-sky-500"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            aria-hidden="true"
                          >
                            <path d="m3 8 3 3 7-7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Animated illustration */}
                <div className="story-visual mx-auto h-[clamp(170px,30svh,260px)] w-full max-w-[640px] md:h-auto md:aspect-[4/3] md:max-h-[480px]">
                  <SceneVisual index={index} />
                </div>
              </article>
            )
          )}
        </div>

        {/* Bottom navigation */}
        <div className="relative z-10 mx-auto w-[calc(100%_-_40px)] max-w-[1440px] pb-5 sm:w-[calc(100%_-_64px)] sm:pb-6 lg:w-[calc(100%_-_112px)]">
          <div className="mb-3 flex items-center justify-between gap-3 text-[9px] text-[#7298ad]">
            <p className="flex items-center gap-2">
              <span className="story-auto-dot" />
              Automatically exploring our story
            </p>

            <span>
              Technology. Connected to your business.
            </span>
          </div>

          {/* Animated progress bar */}
          <div
            className="h-[3px] overflow-hidden rounded-full bg-sky-100"
            aria-hidden="true"
          >
            <div
              data-story-progress
              className="h-full origin-left rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-sky-300"
            />
          </div>

          {/* Manual navigation */}
          <nav
            aria-label="About Zylo chapters"
            className="grid grid-cols-4 gap-1 pt-2 sm:gap-3"
          >
            {scenes.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                data-story-step
                data-active={index === 0 ? "true" : "false"}
                aria-current={index === 0 ? "step" : undefined}
                aria-controls={`zylo-story-${index}`}
                onClick={() => navigate.current?.(index)}
                className="story-nav-button flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg px-1 py-2 text-[9px] font-medium text-[#7298ad] transition-colors hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 data-[active=true]:bg-sky-50 data-[active=true]:text-sky-700 sm:justify-start sm:px-3 sm:text-xs"
              >
                <span className="hidden font-mono text-[9px] text-sky-400 min-[480px]:inline">
                  0{index + 1}
                </span>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <style jsx>{`
        .story-stage {
          isolation: isolate;
        }

        /* Large moving background lights */
        .story-glow {
          position: absolute;
          z-index: -1;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          filter: blur(65px);
          pointer-events: none;
          opacity: 0.65;
          will-change: transform;
        }

        .story-glow-one {
          top: 5%;
          right: 5%;
          background: #7dd3fc;
          animation: glowOne 7s ease-in-out infinite alternate;
        }

        .story-glow-two {
          bottom: 0;
          left: 5%;
          width: 320px;
          height: 320px;
          background: #bfdbfe;
          animation: glowTwo 9s ease-in-out infinite alternate;
        }

        .story-glow-three {
          top: 35%;
          left: 43%;
          width: 220px;
          height: 220px;
          background: #bae6fd;
          opacity: 0.35;
          animation: glowThree 6s ease-in-out infinite alternate;
        }

        /* Continuous moving light beams */
        .story-light-beam {
          position: absolute;
          z-index: 0;
          top: -20%;
          left: -45%;
          width: 25%;
          height: 140%;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(56, 189, 248, 0.15),
            transparent
          );
          transform: skewX(-20deg);
          animation: beamMove 8s linear infinite;
        }

        .story-light-beam-two {
          top: -20%;
          left: -70%;
          width: 12%;
          opacity: 0.6;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(14, 165, 233, 0.12),
            transparent
          );
          animation: beamMoveTwo 11s linear infinite;
        }

        /* Floating particles */
        .story-particle {
          position: absolute;
          z-index: 0;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #38bdf8;
          box-shadow: 0 0 18px rgba(14, 165, 233, 0.65);
          pointer-events: none;
        }

        .story-particle-one {
          top: 25%;
          left: 12%;
          animation: particleOne 5s ease-in-out infinite;
        }

        .story-particle-two {
          top: 70%;
          left: 38%;
          width: 6px;
          height: 6px;
          animation: particleTwo 6s ease-in-out infinite;
        }

        .story-particle-three {
          top: 20%;
          right: 18%;
          width: 10px;
          height: 10px;
          animation: particleThree 7s ease-in-out infinite;
        }

        .story-particle-four {
          right: 8%;
          bottom: 18%;
          width: 5px;
          height: 5px;
          animation: particleFour 5.5s ease-in-out infinite;
        }

        /* Status indicators */
        .story-status-dot,
        .story-auto-dot {
          animation: statusPulse 1.5s ease-in-out infinite;
          box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.45);
        }

        .story-auto-dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #0ea5e9;
        }

        /* Animated heading */
        .story-heading span {
          background: linear-gradient(
            100deg,
            #0284c7 10%,
            #38bdf8 45%,
            #0369a1 75%,
            #0284c7 100%
          );
          background-size: 220% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: headingShine 4s linear infinite;
        }

        /* Floating illustration */
        .story-visual {
          animation: visualFloat 4s ease-in-out infinite;
          will-change: transform;
        }

        .visual-orbit {
          transform-box: fill-box;
          transform-origin: center;
          animation: orbitSpin 25s linear infinite;
        }

        .story-nav-button {
          position: relative;
          overflow: hidden;
        }

        .story-nav-button[data-active="true"] {
          box-shadow: inset 0 -2px 0 #38bdf8;
        }

        /* Keyframes */
        @keyframes glowOne {
          0% {
            transform: translate3d(0, 0, 0) scale(0.85);
          }
          100% {
            transform: translate3d(-110px, 75px, 0) scale(1.25);
          }
        }

        @keyframes glowTwo {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(100px, -80px, 0) scale(1.3);
          }
        }

        @keyframes glowThree {
          0% {
            transform: translate3d(-30px, 20px, 0) scale(0.8);
          }
          100% {
            transform: translate3d(60px, -50px, 0) scale(1.3);
          }
        }

        @keyframes beamMove {
          0% {
            left: -45%;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 0.8;
          }
          100% {
            left: 130%;
            opacity: 0;
          }
        }

        @keyframes beamMoveTwo {
          0% {
            left: -70%;
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          100% {
            left: 140%;
            opacity: 0;
          }
        }

        @keyframes particleOne {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(35px, -45px);
          }
        }

        @keyframes particleTwo {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-30px, -55px);
          }
        }

        @keyframes particleThree {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-45px, 35px);
          }
        }

        @keyframes particleFour {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(25px, -40px);
          }
        }

        @keyframes statusPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.4);
            opacity: 1;
          }
          50% {
            box-shadow: 0 0 0 7px rgba(14, 165, 233, 0);
            opacity: 0.7;
          }
        }

        @keyframes headingShine {
          to {
            background-position: 220% center;
          }
        }

        @keyframes visualFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes orbitSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .story-glow,
          .story-light-beam,
          .story-particle,
          .story-status-dot,
          .story-auto-dot,
          .story-heading span,
          .story-visual,
          .visual-orbit {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
