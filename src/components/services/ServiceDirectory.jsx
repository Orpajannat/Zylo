
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "./servicesData";
import { Arrow, containerClass, Eyebrow } from "./ServicesUI";
import { contactHref, serviceRoutes } from "../layout/navigation";

export default function ServiceDirectory({
  displayClass,
  activeService,
  onSelectService,
}) {
  const root = useRef(null);

  // Scroll reveal animation
  useEffect(() => {
    if (!root.current) return;

    const elements = root.current.querySelectorAll("[data-reveal]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Animate expanded service content
  useEffect(() => {
    if (!activeService || !root.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const content = root.current.querySelector(
      `#service-${activeService} [data-service-body]`
    );

    if (!content) return;

    const animation = content.animate(
      [
        {
          opacity: 0,
          transform: "translateY(25px)",
          filter: "blur(5px)",
        },
        {
          opacity: 1,
          transform: "translateY(0)",
          filter: "blur(0)",
        },
      ],
      {
        duration: 750,
        easing: "cubic-bezier(.16,1,.3,1)",
      }
    );

    return () => animation.cancel();
  }, [activeService]);

  // Accordion control
  function toggle(event, service) {
    event.preventDefault();

    const opening = activeService !== service.key;

    onSelectService(opening ? service.key : null);

    if (!opening) return;

    requestAnimationFrame(() => {
      const node = document.getElementById(`service-${service.key}`);

      const header =
        document.querySelector("body > header")?.offsetHeight || 80;

      if (node && node.getBoundingClientRect().top < header + 12) {
        node.scrollIntoView({
          block: "start",
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
            ? "instant"
            : "smooth",
        });
      }
    });
  }

  return (
    <section
      ref={root}
      id="service-directory"
      tabIndex={-1}
      aria-labelledby="service-directory-heading"
      className="service-directory relative isolate scroll-mt-28 overflow-hidden bg-white py-16 outline-none sm:py-20 lg:py-28"
    >
      <style jsx>{`
        /* =====================================
           MAIN SECTION
        ===================================== */

        .service-directory {
          position: relative;
          isolation: isolate;
          background: #ffffff;
        }

        /* =====================================
           ANIMATED BACKGROUND
        ===================================== */

        .wave-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .wave-art {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 1;
          overflow: visible;
        }

        /* Main sky-blue wave */

        .sky-wave {
          transform-box: fill-box;
          transform-origin: center;
          animation: sky-wave-move 7s ease-in-out infinite alternate;
        }

        /* Secondary light-blue wave */

        .light-wave {
          transform-box: fill-box;
          transform-origin: center;
          animation: light-wave-move 9s ease-in-out infinite alternate;
        }

        /* Lower navy wave */

        .navy-wave {
          transform-box: fill-box;
          transform-origin: center;
          animation: navy-wave-move 8s ease-in-out infinite alternate;
        }

        .wave-accent {
          animation: accent-move 5s ease-in-out infinite alternate;
        }

        @keyframes sky-wave-move {
          0% {
            transform: translate(-35px, -15px) scale(1);
          }

          100% {
            transform: translate(35px, 30px) scale(1.08);
          }
        }

        @keyframes light-wave-move {
          0% {
            transform: translate(30px, -20px) scale(1);
          }

          100% {
            transform: translate(-35px, 25px) scale(1.1);
          }
        }

        @keyframes navy-wave-move {
          0% {
            transform: translate(25px, 0);
          }

          100% {
            transform: translate(-30px, -25px);
          }
        }

        @keyframes accent-move {
          0% {
            transform: translateX(-45px);
            opacity: 0.3;
          }

          100% {
            transform: translateX(45px);
            opacity: 1;
          }
        }

        /* =====================================
           FLOATING LIGHT ORBS
        ===================================== */

        .motion-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(55px);
          will-change: transform;
        }

        .motion-orb-one {
          width: 320px;
          height: 320px;
          top: 8%;
          right: 8%;
          background: rgba(56, 189, 248, 0.22);
          animation: orb-one 9s ease-in-out infinite alternate;
        }

        .motion-orb-two {
          width: 280px;
          height: 280px;
          bottom: 5%;
          left: 4%;
          background: rgba(11, 31, 58, 0.12);
          animation: orb-two 11s ease-in-out infinite alternate;
        }

        @keyframes orb-one {
          0% {
            transform: translate(0, 0) scale(0.85);
          }

          100% {
            transform: translate(-100px, 75px) scale(1.2);
          }
        }

        @keyframes orb-two {
          0% {
            transform: translate(0, 0) scale(1);
          }

          100% {
            transform: translate(100px, -65px) scale(1.25);
          }
        }

        /* =====================================
           MOVING LIGHT EFFECT
        ===================================== */

        .background-shimmer {
          position: absolute;
          top: -20%;
          left: -55%;
          width: 45%;
          height: 145%;
          opacity: 0;
          pointer-events: none;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            rgba(56, 189, 248, 0.12),
            transparent
          );

          transform: rotate(20deg);
          animation: background-shimmer 12s ease-in-out infinite;
        }

        @keyframes background-shimmer {
          0% {
            left: -55%;
            opacity: 0;
          }

          15% {
            opacity: 1;
          }

          75% {
            opacity: 0.8;
          }

          100% {
            left: 130%;
            opacity: 0;
          }
        }

        /* =====================================
           HEADING ANIMATION
        ===================================== */

        .heading-accent {
          position: relative;
          width: 75px;
          height: 3px;
          margin-top: 22px;
          overflow: hidden;
          border-radius: 20px;
          background: #dbeafe;
        }

        .heading-accent::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          border-radius: inherit;
          background: #38bdf8;
          animation: heading-line 2.5s ease-in-out infinite alternate;
        }

        @keyframes heading-line {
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

        [data-reveal] {
          opacity: 0;
          transform: translateY(28px);
          filter: blur(3px);

          transition:
            opacity 0.85s ease,
            transform 0.85s cubic-bezier(.16, 1, .3, 1),
            filter 0.85s ease;
        }

        [data-reveal].is-visible {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        /* =====================================
           SERVICE ACCORDION
        ===================================== */

        .service-row {
          position: relative;
          background: transparent;
          border-color: #dce8f0;
          transition: border-color 0.45s ease;
        }

        .service-row::before {
          display: none;
          content: none;
        }

        .service-row:hover,
        .service-row[open] {
          background: transparent;
          border-color: rgba(56, 189, 248, 0.7);
        }

        .service-title {
          transition:
            color 0.4s ease,
            transform 0.5s cubic-bezier(.16, 1, .3, 1);
        }

        .service-row:hover .service-title,
        .service-row[open] .service-title {
          color: #0284c7;
          transform: translateX(7px);
        }

        .service-number {
          transition:
            color 0.4s ease,
            transform 0.4s ease;
        }

        .service-row:hover .service-number,
        .service-row[open] .service-number {
          color: #0b1f3a;
          transform: translateY(-3px);
        }

        .service-plus {
          transition:
            transform 0.6s cubic-bezier(.16, 1, .3, 1),
            background 0.4s ease,
            border-color 0.4s ease;
        }

        .service-row:hover .service-plus {
          border-color: #38bdf8;
          background: #f0f9ff;
        }

        /* =====================================
           EXPANDED SERVICE CONTENT
        ===================================== */

        .service-body {
          background: transparent;
        }

        .focus-item {
          transition:
            transform 0.35s ease,
            color 0.35s ease;
        }

        .focus-item:hover {
          transform: translateX(5px);
          color: #075985;
        }

        .focus-check {
          transition: transform 0.4s ease;
        }

        .focus-item:hover .focus-check {
          transform: scale(1.3) rotate(8deg);
        }

        /* =====================================
           IMAGE ANIMATION
        ===================================== */

        .service-image {
          position: relative;
          overflow: hidden;
          border: 1px solid #dce8f0;

          box-shadow: 0 15px 40px rgba(11, 31, 58, 0.09);

          transition:
            transform 0.7s cubic-bezier(.16, 1, .3, 1),
            box-shadow 0.7s ease;
        }

        .service-image:hover {
          transform: translateY(-9px);
          box-shadow: 0 25px 55px rgba(11, 31, 58, 0.18);
        }

        .service-image :global(img) {
          animation: image-live-motion 7s ease-in-out infinite alternate;
          transition:
            filter 0.5s ease,
            transform 0.8s ease;
        }

        .service-image:hover :global(img) {
          animation-play-state: paused;
          transform: scale(1.12);
          filter: saturate(1.2);
        }

        @keyframes image-live-motion {
          from {
            transform: scale(1);
          }

          to {
            transform: scale(1.09);
          }
        }

        /* Moving image highlight */

        .image-line {
          position: absolute;
          top: 0;
          left: -100%;
          z-index: 2;

          width: 65%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #38bdf8,
            #ffffff,
            transparent
          );

          animation: image-line-move 4.5s ease-in-out infinite;
        }

        @keyframes image-line-move {
          0% {
            left: -100%;
          }

          100% {
            left: 150%;
          }
        }

        .image-caption {
          transition:
            transform 0.4s ease,
            color 0.4s ease;
        }

        .service-image:hover ~ .image-caption {
          transform: translateX(4px);
          color: #075985;
        }

        /* =====================================
           BUTTON ANIMATION
        ===================================== */

        .service-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;

          color: #ffffff !important;
          background: #0b1f3a !important;
          border: 1px solid #0b1f3a;

          transition:
            background 0.4s ease,
            transform 0.4s cubic-bezier(.16, 1, .3, 1),
            box-shadow 0.4s ease;
        }

        .service-cta:hover {
          color: #ffffff !important;
          background: #075985 !important;
          border-color: #075985;

          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(11, 31, 58, 0.2);
        }

        .service-cta::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;

          width: 55%;
          height: 100%;

          transform: skewX(-22deg);
          background: rgba(255, 255, 255, 0.25);

          transition: left 0.75s ease;
        }

        .service-cta:hover::after {
          left: 150%;
        }

        .cta-arrow {
          transition: transform 0.4s ease;
        }

        .service-cta:hover .cta-arrow {
          transform: translate(3px, -3px);
        }

        .contact-link {
          transition:
            color 0.35s ease,
            transform 0.35s ease;
        }

        .contact-link:hover {
          transform: translateX(4px);
          color: #0284c7;
        }

        /* =====================================
           RESPONSIVE BACKGROUND
        ===================================== */

        @media (max-width: 640px) {
          .motion-orb-one {
            width: 210px;
            height: 210px;
            right: -70px;
          }

          .motion-orb-two {
            width: 190px;
            height: 190px;
            left: -70px;
          }

          .background-shimmer {
            width: 70%;
          }
        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .sky-wave,
          .light-wave,
          .navy-wave,
          .wave-accent,
          .motion-orb,
          .background-shimmer,
          .heading-accent::after,
          .image-line,
          .service-image :global(img) {
            animation: none !important;
          }

          [data-reveal] {
            opacity: 1;
            transform: none;
            filter: none;
            transition: none;
          }

          .service-image,
          .service-cta,
          .service-title,
          .service-plus,
          .focus-item {
            transition: none;
          }
        }
      `}</style>

      {/* =====================================
          ANIMATED BACKGROUND
      ===================================== */}

      <div className="wave-background" aria-hidden="true">
        <svg
          className="wave-art"
          viewBox="0 0 1440 1100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="skyWave"
              x1="1000"
              y1="0"
              x2="500"
              y2="700"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#38BDF8" stopOpacity="0.20" />
              <stop offset="0.55" stopColor="#7DD3FC" stopOpacity="0.13" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="lightWave"
              x1="1200"
              y1="100"
              x2="500"
              y2="800"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#BAE6FD" stopOpacity="0.32" />
              <stop offset="0.65" stopColor="#E0F2FE" stopOpacity="0.18" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="navyWave"
              x1="720"
              y1="800"
              x2="720"
              y2="1100"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0B1F3A" stopOpacity="0" />
              <stop offset="1" stopColor="#0B1F3A" stopOpacity="0.14" />
            </linearGradient>

            <linearGradient
              id="waveStroke"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="0.5" stopColor="#0284C7" stopOpacity="0.55" />
              <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            className="sky-wave"
            d="M580 -100 C760 20 850 90 1030 95 C1190 100 1320 30 1500 5 L1500 560 C1330 510 1220 420 1050 430 C870 440 790 540 620 460 C470 390 440 190 580 -100Z"
            fill="url(#skyWave)"
          />

          <path
            className="light-wave"
            d="M800 -100 C990 10 1090 150 1260 155 C1360 160 1440 110 1500 85 L1500 500 C1320 475 1240 390 1090 395 C910 400 840 510 690 435 C570 375 640 120 800 -100Z"
            fill="url(#lightWave)"
          />

          <path
            className="navy-wave"
            d="M-80 930 C160 810 330 835 520 885 C730 940 880 1010 1080 955 C1250 910 1380 810 1520 825 L1520 1150 L-80 1150Z"
            fill="url(#navyWave)"
          />

          <path
            className="wave-accent"
            d="M-60 865 C180 760 360 800 550 850 C750 905 900 970 1110 890 C1290 820 1380 760 1500 780"
            stroke="url(#waveStroke)"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Floating orbs */}

        <div className="motion-orb motion-orb-one" />
        <div className="motion-orb motion-orb-two" />

        {/* Moving light */}

        <div className="background-shimmer" />
      </div>

      {/* =====================================
          SECTION CONTENT
      ===================================== */}

      <div className={`${containerClass} relative z-10`}>
        {/* Heading */}

        <div
          data-reveal
          className="mb-10 grid min-w-0 gap-6 lg:mb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16"
        >
          <div>
            <Eyebrow>02 / The capabilities</Eyebrow>

            <h2
              id="service-directory-heading"
              className={`${displayClass} mt-5 max-w-[22ch] text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.05em] text-[#0B1F3A]`}
            >
              The building blocks
              <br className="hidden sm:block" />
              of better business.
            </h2>

            <div className="heading-accent" />
          </div>

          <p className="max-w-[44ch] text-sm leading-7 text-[#52677F] lg:justify-self-end">
            Six capabilities, designed to work together. Explore one service
            or connect several around the bigger picture.
          </p>
        </div>

        {/* Service list */}

        <div className="border-t border-[#dce8f0]">
          {services.map((service, index) => (
            <details
              key={service.key}
              id={`service-${service.key}`}
              data-service-details
              open={activeService === service.key}
              onToggle={(event) => {
                if (
                  event.currentTarget.open &&
                  activeService !== service.key
                ) {
                  onSelectService(service.key);
                }
              }}
              className="service-row group/service scroll-mt-28 border-b"
            >
              {/* Service heading */}

              <summary
                data-reveal
                onClick={(event) => toggle(event, service)}
                className="grid min-h-24 cursor-pointer list-none grid-cols-[1.75rem_minmax(0,1fr)_2.25rem] items-center gap-3 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)_2.75rem] sm:gap-4 lg:grid-cols-[3rem_minmax(0,1fr)_11rem_2.75rem] lg:gap-6 [&::-webkit-details-marker]:hidden"
              >
                <span className="service-number font-mono text-[10px] text-[#0284C7]">
                  0{index + 1}
                </span>

                <h3
                  className={`${displayClass} service-title text-[clamp(1.375rem,2.5vw,2.25rem)] leading-tight font-medium tracking-[-0.04em] text-[#0B1F3A]`}
                >
                  {service.title}
                </h3>

                <span className="hidden text-[10px] text-[#71869B] lg:block">
                  {service.category}
                </span>

                {/* Plus icon */}

                <span
                  aria-hidden="true"
                  className={`service-plus grid size-9 place-items-center rounded-full border sm:size-11 ${
                    activeService === service.key
                      ? "rotate-45 border-[#38BDF8] bg-[#E0F2FE] text-[#0284C7]"
                      : "border-[#DCE8F0] text-[#0B1F3A]"
                  }`}
                >
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 12h14M12 5v14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>

              {/* Expanded service content */}

              <div
                data-service-body
                className="service-body grid min-w-0 gap-7 pb-8 sm:pb-10 sm:pl-14 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-14 lg:pl-20"
              >
                {/* Text content */}

                <div className="min-w-0">
                  <p className="max-w-[52ch] text-sm leading-7 text-[#52677F]">
                    {service.description}
                  </p>

                  <p
                    className={`${displayClass} mt-5 max-w-[32ch] text-xl leading-relaxed font-medium tracking-[-0.02em] text-[#163D61]`}
                  >
                    {service.outcome}
                  </p>

                  <p className="mt-6 text-[9px] font-bold tracking-[0.14em] text-[#0284C7]">
                    WHAT WE HELP YOU BUILD
                  </p>

                  <ul
                    aria-label={`${service.title} focus areas`}
                    className="mt-3 space-y-2.5"
                  >
                    {service.focus.map((item) => (
                      <li
                        key={item}
                        className="focus-item flex items-center gap-2.5 text-xs leading-6 text-[#405B75]"
                      >
                        <svg
                          aria-hidden="true"
                          className="focus-check size-3.5 shrink-0 text-[#0284C7]"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="m4 10 4 4 8-8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Buttons */}

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={
                        service.key === "integration"
                          ? contactHref("Integration Services")
                          : serviceRoutes[service.key]
                      }
                      aria-label={
                        service.key === "integration"
                          ? "Discuss integration with Zylo"
                          : `Explore ${service.title}`
                      }
                      className="service-cta inline-flex min-h-11 items-center gap-3 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <span className="relative z-10">
                        {service.key === "integration"
                          ? "Plan your integration"
                          : "Explore this service"}
                      </span>

                      <span className="cta-arrow relative z-10">
                        <Arrow diagonal className="size-3.5" />
                      </span>
                    </Link>

                    <Link
                      href={contactHref(service.title)}
                      className="contact-link inline-flex min-h-11 items-center gap-2 rounded-md text-xs font-semibold text-[#075985]"
                    >
                      Talk to our team
                      <Arrow className="size-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Service image */}

                <figure className="min-w-0">
                  <div className="service-image group/image relative aspect-[16/11] rounded-2xl bg-[#E0F2FE]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-transparent to-transparent"
                    />

                    <div className="image-line" aria-hidden="true" />

                    <span className="absolute bottom-4 left-4 flex items-center gap-2 text-[9px] font-semibold tracking-[0.12em] text-white">
                      <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                      {service.category.toUpperCase()}
                    </span>
                  </div>

                  <figcaption className="image-caption mt-3 flex items-center justify-between gap-3 text-[10px] text-[#71869B]">
                    <span>{service.label}</span>

                    <span className="font-mono text-[#0B1F3A]">
                      ZYLO / 0{index + 1}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
