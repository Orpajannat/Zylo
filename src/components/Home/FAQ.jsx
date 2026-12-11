"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--faq-display" });
const body = Inter({ subsets: ["latin"], variable: "--faq-body" });

// Questions and the first answer are from the supplied reference.
// Answers hidden in the reference are drafted from the existing service copy.
const QUESTIONS = [
  {
    question: "How much does Odoo ERP implementation cost?",
    topic: "ERP implementation",
    answer: "The Odoo license is highly affordable at $10.90 per user/month. However, Zylo manages essential investments beyond the license, including back-end code customisation, GitHub access, and secure hosting on Odoo.sh or on-premises servers, to fit your specific budget.",
  },
  {
    question: "What is the difference between Power BI and Pulse?",
    topic: "Analytics & Pulse",
    answer: "Power BI is used for interactive dashboards, visual reporting, and business monitoring. Pulse is Zylo’s AI-driven data solution for turning complex datasets into forward-looking strategic signals. The right approach depends on whether you need reporting, predictive insights, or both.",
  },
  {
    question: "Do I need an ERP system to use Business Intelligence tools?",
    topic: "Data integrations",
    answer: "No. Business Intelligence tools can work with data from spreadsheets, databases, and other business systems. An ERP can provide a more consistent data foundation, but Zylo can help connect and prepare the sources you already use.",
  },
  {
    question: "What kind of support does Zylo offer after a project is finished?",
    topic: "Ongoing support",
    answer: "Support can include technical assistance, team training, handover, and ongoing maintenance. The scope of post-project support is agreed around your systems, operational needs, and project requirements.",
  },
  {
    question: "How do you handle physical or handwritten data?",
    topic: "Data digitization",
    answer: "Zylo applies OCR to digitize physical records and structure historical information for analytics. Handwritten or low-quality documents may also need review and validation so the resulting data is dependable.",
  },
  {
    question: "Does Zylo provide Microsoft licensing?",
    topic: "Microsoft licensing",
    answer: "Microsoft licensing requirements depend on the products, users, and deployment you need. Contact Zylo to confirm licensing availability and the options relevant to your project.",
  },
  {
    question: "Can Zylo help with Big Data that exceeds my current tools?",
    topic: "Big Data engineering",
    answer: "Yes. Zylo designs scalable data platforms and engineering pipelines for large, complex datasets, including enterprise environments built with technologies such as Cloudera and Databricks. We assess your data volume, current tools, and goals to shape an appropriate architecture.",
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

function ConversationGraphic() {
  return (
    <svg className="h-auto w-full max-w-[17rem]" viewBox="0 0 260 156" fill="none" aria-hidden="true">
      <g className="faq-ring">
        <circle cx="160" cy="78" r="61" stroke="#67D9FF" strokeOpacity="0.2" strokeDasharray="3 10" />
        <circle cx="160" cy="78" r="47" stroke="white" strokeOpacity="0.07" />
      </g>
      <path className="faq-flow" d="M111 62C147 62 128 108 164 108" stroke="#00AEEF" strokeWidth="2" strokeDasharray="4 7" />
      <g className="faq-float">
        <path d="M30 20H116C125 20 132 27 132 36V75C132 84 125 91 116 91H65L47 105V91H30C21 91 14 84 14 75V36C14 27 21 20 30 20Z" fill="white" />
        <circle cx="73" cy="55" r="22" fill="#E4F6FE" />
        <path d="M67 48C67 41 80 40 80 48C80 53 73 53 73 59M73 66V67" stroke="#17508F" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="faq-float">
        <path d="M165 81H227C236 81 243 88 243 97V119C243 128 236 135 227 135H218V146L202 135H165C156 135 149 128 149 119V97C149 88 156 81 165 81Z" fill="#00AEEF" />
        {[181, 196, 211].map((x) => <circle key={x} className="faq-reply-dot" cx={x} cy="108" r="3.5" fill="white" />)}
      </g>
      <circle cx="20" cy="130" r="3" fill="#00AEEF" fillOpacity="0.7" />
      <circle cx="239" cy="29" r="2" fill="#8CE4FF" />
    </svg>
  );
}

function SupportCard({ openIndex, onContact, className = "" }) {
  return (
    <div className={["faq-support relative overflow-hidden rounded-[1.75rem] bg-[#0F2F57] p-5 text-white shadow-[0_20px_55px_-30px_rgba(14,42,77,0.35)] sm:p-6", className].join(" ")}>
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-white/5" aria-hidden="true" />
      <div className="relative flex min-w-0 items-center justify-between gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9EC5E4]">Let’s talk</span>
        <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-medium tabular-nums text-[#B9E9FC]">{openIndex === null ? "07 FAQs" : "0" + (openIndex + 1) + " / 07"}</span>
      </div>
      <div className="relative -my-1 flex justify-center"><ConversationGraphic /></div>
      <div className="relative">
        <h3 className="font-[family-name:var(--faq-display)] text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]">Still have questions?</h3>
        <p className="mt-2 text-sm leading-6 text-[#C0D4E8]">Our team is here to help. Contact us for a personalized consultation.</p>
        <Link href="#contact-form" onClick={onContact} className="mt-5 flex min-h-11 w-full min-w-0 items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#17508F] transition-colors hover:bg-[#DDF5FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#66D9FF] motion-reduce:transition-none">
          <span className="min-w-0 break-words">Contact us</span>
          <svg className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10" /></svg>
        </Link>
        <div className="mt-5 h-px overflow-hidden bg-white/10" aria-hidden="true"><div className="faq-scroll-fill h-full w-full origin-left bg-[#00AEEF] [transform:scaleX(0)]" /></div>
        <p className="faq-topic-caption mt-3 min-h-5 text-[11px] leading-5 text-[#9FC4E2] [overflow-wrap:anywhere]">{openIndex === null ? "Explore the questions at your own pace." : "Exploring: " + QUESTIONS[openIndex].topic}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const root = useRef(null);
  const aside = useRef(null);
  const contactScroll = useRef({ tween: null });
  const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
  const [openIndex, setOpenIndex] = useState(0);

  const onQuestionKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowDown") next = (index + 1) % QUESTIONS.length;
    else if (event.key === "ArrowUp") next = (index + QUESTIONS.length - 1) % QUESTIONS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = QUESTIONS.length - 1;
    else return;
    event.preventDefault();
    root.current.querySelectorAll("[data-faq-question]")[next].focus();
  };

  const goToContact = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById("contact-form");
    if (!target) return;
    event.preventDefault();
    const headerHeight = Math.ceil(document.querySelector("body > header")?.getBoundingClientRect().height || 0);
    contactScroll.current.tween?.kill();
    contactScroll.current.tween = gsap.to(window, {
      scrollTo: { y: target, offsetY: headerHeight + 16, autoKill: true },
      duration: reduced ? 0 : 1.3,
      ease: "power2.inOut",
      onComplete: () => target.querySelector("input")?.focus({ preventScroll: true }),
    });
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const el = root.current;
    const panels = [...el.querySelectorAll(".faq-answer")];
    const bodies = [...el.querySelectorAll(".faq-answer-inner")];
    const animations = [
      gsap.to(panels, {
        height: (i) => i === openIndex ? bodies[i].offsetHeight : 0,
        opacity: (i) => i === openIndex ? 1 : 0,
        duration: reduced ? 0 : 0.48,
        ease: "power2.inOut",
        overwrite: true,
        onComplete: () => {
          if (openIndex !== null) gsap.set(panels[openIndex], { height: "auto" });
          ScrollTrigger.refresh(true);
        },
      }),
      gsap.to(el.querySelectorAll(".faq-plus-vertical"), {
        scaleY: (i) => i === openIndex ? 0 : 1,
        opacity: (i) => i === openIndex ? 0 : 1,
        svgOrigin: "12 12",
        duration: reduced ? 0 : 0.3,
        ease: "power2.out",
        overwrite: true,
      }),
      gsap.fromTo(el.querySelectorAll(".faq-topic-caption"), { opacity: reduced ? 1 : 0, y: reduced ? 0 : 5 }, {
        opacity: 1, y: 0, duration: reduced ? 0 : 0.35, ease: "power2.out", overwrite: true,
      }),
    ];
    if (openIndex !== null) animations.push(gsap.fromTo(bodies[openIndex], { y: reduced ? 0 : 8 }, {
      y: 0, duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.12, ease: "power2.out", overwrite: true,
    }));
    return () => animations.forEach((animation) => animation.kill());
  }, [openIndex, reduced]);

  useEffect(() => {
    const node = aside.current;
    const header = document.querySelector("body > header");
    let frame;
    const update = () => {
      const top = Math.ceil(header?.getBoundingClientRect().height || 0) + 16;
      node.style.setProperty("--faq-sticky-top", top + "px");
      node.dataset.sticky = String(window.innerWidth >= 1024 && node.offsetHeight + top + 16 <= window.innerHeight);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    if (header) observer.observe(header);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const scrollState = contactScroll.current;
    if (reduced) return () => scrollState.tween?.kill();
    const el = root.current;
    let visible = false;
    let loops = [];
    const sync = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
    const context = gsap.context(() => {
      gsap.from(".faq-intro", { opacity: 0, y: 22, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      gsap.utils.toArray(".faq-support").forEach((support) => {
        gsap.from(support, { opacity: 0, y: 26, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: support, start: "top 94%", once: true } });
      });
      gsap.utils.toArray(".faq-item").forEach((item, i) => {
        gsap.from(item, {
          opacity: 0, x: i % 2 ? 12 : -12, y: 20, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 96%", once: true },
        });
      });
      gsap.fromTo(".faq-scroll-fill", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: ".faq-list", start: "top 70%", end: "bottom 45%", scrub: 0.85 },
      });
      loops = [
        gsap.to(".faq-float", { y: -5, duration: 2.8, stagger: 0.45, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".faq-ring", { rotation: 360, svgOrigin: "160 78", duration: 42, repeat: -1, ease: "none", paused: true }),
        gsap.to(".faq-flow", { strokeDashoffset: -22, duration: 1.5, repeat: -1, ease: "none", paused: true }),
        gsap.fromTo(".faq-reply-dot", { opacity: 0.45 }, { opacity: 1, duration: 0.8, stagger: 0.15, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".faq-orb", { x: 20, y: -18, scale: 1.08, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
      ];
    }, el);
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scrollState.tween?.kill();
      context.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={root}
      id="faq"
      aria-labelledby="faq-heading"
      className={[display.variable, body.variable, "relative overflow-x-clip border-t border-[#DDE8F2] bg-[#FBFDFF] py-12 font-[family-name:var(--faq-body)] text-[#0E2A4D] sm:py-16 lg:py-20"].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="faq-orb absolute -right-40 top-32 size-96 rounded-full bg-[#00AEEF]/5 blur-[100px]" />
        <span className="faq-orb absolute -left-40 bottom-20 size-80 rounded-full bg-[#17508F]/5 blur-[90px]" />
      </div>
      <div className="container relative mx-auto grid min-w-0 gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12 xl:gap-16">
        <aside ref={aside} className="relative min-w-0 self-start lg:data-[sticky=true]:sticky lg:data-[sticky=true]:top-[var(--faq-sticky-top,6rem)]">
          <header className="faq-intro">
            <p className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17508F]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#00AEEF]" />A little clarity
            </p>
            <h2 id="faq-heading" className="max-w-[15ch] font-[family-name:var(--faq-display)] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight [overflow-wrap:anywhere]">
              Frequently asked <span className="text-[#1686B6]">questions.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#5B738C] sm:text-base sm:leading-7">
              Partner with a team that understands your challenges and delivers solutions that matter.
            </p>
          </header>

          <SupportCard openIndex={openIndex} onContact={goToContact} className="hidden lg:block lg:mt-8" />
        </aside>

        <div className="faq-list min-w-0">
          <div className="mb-4 flex items-center justify-between gap-3 px-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#69849D]">The essentials, explained</p>
            <span className="text-[10px] font-medium text-[#1686B6]">07 questions</span>
          </div>
          <div className="grid min-w-0 gap-3">
            {QUESTIONS.map((item, i) => {
              const open = openIndex === i;
              return (
                <article key={item.question} className={["faq-item min-w-0 overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none", open ? "border-[#00AEEF]/50 shadow-[0_12px_40px_-24px_rgba(23,80,143,0.3)]" : "border-[#DDE7F0] hover:border-[#A5C8E2]"].join(" ")}>
                  <h3>
                    <button
                      type="button"
                      id={"faq-question-" + i}
                      data-faq-question
                      aria-expanded={open}
                      aria-controls={"faq-answer-" + i}
                      onClick={() => setOpenIndex(open ? null : i)}
                      onKeyDown={(event) => onQuestionKeyDown(event, i)}
                      className="flex min-h-[76px] w-full min-w-0 scroll-mt-24 items-center gap-3 rounded-2xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#17508F] sm:gap-4 sm:px-5 sm:py-5"
                    >
                      <span className={["shrink-0 text-[10px] font-semibold tabular-nums", open ? "text-[#1686B6]" : "text-[#8BA2B8]"].join(" ")} aria-hidden="true">{"0" + (i + 1)}</span>
                      <span className="min-w-0 flex-1 text-sm font-semibold leading-6 text-[#0E2A4D] [overflow-wrap:anywhere] sm:text-base">{item.question}</span>
                      <span className={["flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none", open ? "bg-[#17508F] text-white" : "bg-[#EDF5FB] text-[#17508F]"].join(" ")} aria-hidden="true">
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                          <path d="M6 12h12" />
                          <path className="faq-plus-vertical" d="M12 6v12" style={{ opacity: i === 0 ? 0 : 1 }} />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={"faq-answer-" + i}
                    className="faq-answer overflow-hidden"
                    role="region"
                    aria-labelledby={"faq-question-" + i}
                    aria-hidden={!open}
                    inert={!open}
                    style={{ height: i === 0 ? "auto" : 0, opacity: i === 0 ? 1 : 0 }}
                  >
                    <div className="faq-answer-inner px-4 pb-5 sm:px-5 sm:pb-6">
                      <div className="ml-6 border-t border-[#E7EFF6] pt-4 sm:ml-7">
                        <p className="text-sm leading-7 text-[#526D87] [overflow-wrap:anywhere]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 px-1 text-xs leading-6 text-[#728AA1]">Every business is different. Let’s find the right approach for yours.</p>
        </div>
        <SupportCard openIndex={openIndex} onContact={goToContact} className="lg:hidden" />
      </div>
    </section>
  );
}
