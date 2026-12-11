"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--li-display" });
const body = Inter({ subsets: ["latin"], variable: "--li-body" });

// Titles, publication details, categories, and excerpts are from the supplied reference.
// Article URLs and original cover images were verified against Zylo's public blog.
const ARTICLES = [
  {
    id: "ai-and-automation",
    title: "What is the Difference Between AI And Automation?",
    date: "December 10, 2026", dateTime: "2026-12-10T06:25:13", time: "6:25 am",
    categories: ["Business Intelligence"], topic: "automation",
    excerpt: "Although artificial intelligence (AI) and automation are often used interchangeably, they are not the same. They approach tasks differently. Automation follows predefined rules, workflows, or instructions to complete tasks consistently. AI, on the other hand, can analyze data, recognize patterns, make predictions, and generate outputs based on learned patterns.",
    href: "https://zylo-lab.com/difference-between-ai-and-automation/",
    image: "/image/insights/ai-and-automation.webp", width: 1600, height: 893,
  },
  {
    id: "workflow-automation",
    title: "What Are The Top Benefits Of Workflow Automation",
    date: "August 13, 2026", dateTime: "2026-08-13T08:03:27", time: "8:03 am",
    categories: ["Business Intelligence"], topic: "automation",
    excerpt: "The benefits of workflow automation become clear when you look at how much business time disappears into small repetitive tasks. Employees copy information between systems, wait for approvals, send reminders, update spreadsheets, create reports, and move requests from one person to another. None of these tasks may seem large alone.",
    href: "https://zylo-lab.com/benefits-of-workflow-automation/",
    image: "/image/insights/workflow-automation.webp", width: 1600, height: 893,
  },
  {
    id: "ai-business-operations",
    title: "How to Use AI in Business Operations: A Practical Guide",
    date: "July 30, 2026", dateTime: "2026-07-30T09:03:01", time: "9:03 am",
    categories: ["Business Intelligence"], topic: "automation",
    excerpt: "Running a business today means competing against companies that process data faster, respond to customers quicker, and forecast demand with more precision than ever before. Therefore, learning how to use AI in business operations effectively is now vital for ensuring success.",
    href: "https://zylo-lab.com/how-to-use-ai-in-business-operations/",
    image: "/image/insights/ai-business-operations.webp", width: 1600, height: 900,
  },
  {
    id: "data-driven-decisions",
    title: "The Importance of Data-Driven Decision-Making in Business",
    date: "July 20, 2026", dateTime: "2026-07-20T09:00:04", time: "9:00 am",
    categories: ["Business Intelligence"], topic: "analytics",
    excerpt: "Every business owner makes important decisions every week. Hiring. Pricing. Inventory. Sales targets. Marketing spend. New locations. Technology investments. Many of those decisions are still based on experience, assumptions, or what worked last year. That approach can work in a stable market.",
    href: "https://zylo-lab.com/importance-of-data-driven-decision-making-in-business/",
    image: "/image/insights/data-driven-decisions.webp", width: 1600, height: 900,
  },
  {
    id: "data-analytics-decisions",
    title: "How Does Data Analytics Help in Making Business Decisions",
    date: "June 26, 2026", dateTime: "2026-06-26T05:53:41", time: "5:53 am",
    categories: ["Business Intelligence"], topic: "analytics",
    excerpt: "Every day you make dozens of decisions. Pricing. Hiring. Inventory. Marketing spend. Most business owners make these calls on experience and instinct, and most of the time, they get it partially right. But partially right has a cost. Data analytics closes that gap.",
    href: "https://zylo-lab.com/how-does-data-analytics-help-in-making-business-decisions/",
    image: "/image/insights/data-analytics-decisions.webp", width: 1600, height: 893,
  },
  {
    id: "ai-marketing-cost",
    title: "AI Marketing Automation Cost for Small Businesses in 2026",
    date: "May 25, 2026", dateTime: "2026-05-25T04:06:52", time: "4:06 am",
    categories: ["Business Intelligence", "Cloud Solutions"], topic: "automation",
    excerpt: "Most small business owners Google “AI marketing automation” and immediately feel two things: excited, then confused about the cost. That confusion is valid. Vendors hide the real numbers behind vague tiers, “contact us for pricing” walls, and slick landing pages that never mention onboarding fees, integration costs, or data prep.",
    href: "https://zylo-lab.com/ai-marketing-automation-cost-for-small-businesses/",
    image: "/image/insights/ai-marketing-cost.webp", width: 1376, height: 768,
  },
];

const FILTERS = [
  { id: "all", label: "All insights" },
  { id: "automation", label: "AI & automation" },
  { id: "analytics", label: "Data & analytics" },
];

function useReducedMotion() {
  const subscribe = useCallback((callback) => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }, []);
  return useSyncExternalStore(subscribe, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}

function Arrow({ className = "size-4" }) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>;
}

function JournalGraphic() {
  return <svg className="size-24 shrink-0 sm:size-28" viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <circle className="li-orbit" cx="60" cy="60" r="53" stroke="#86BDD9" strokeOpacity="0.6" strokeDasharray="2 8" />
    <circle cx="60" cy="60" r="42" fill="#EAF6FC" />
    <g className="li-page">
      <path d="M29 40C39 37 48 39 60 44C72 39 81 37 91 40V78C79 75 70 77 60 82C50 77 41 75 29 78V40Z" fill="white" stroke="#17508F" strokeWidth="1.5" />
      <path d="M60 44V82M37 49C43 49 48 50 52 52M37 57C43 57 48 58 52 60M68 52C73 50 78 49 83 49M68 60C73 58 78 57 83 57M68 68C73 66 78 65 83 65" stroke="#6BA8CC" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40 67h7" stroke="#00AEEF" strokeWidth="3" strokeLinecap="round" />
    </g>
    <circle className="li-signal" cx="103" cy="29" r="4" fill="#00AEEF" />
    <circle cx="17" cy="89" r="3" fill="#17508F" fillOpacity="0.4" />
  </svg>;
}

export default function LatestInsights() {
  const root = useRef(null);
  const preview = useRef(null);
  const collection = useRef(null);
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(ARTICLES[0].id);
  const articles = filter === "all" ? ARTICLES : ARTICLES.filter((article) => article.topic === filter);
  const article = ARTICLES.find((item) => item.id === activeId);
  const activeIndex = ARTICLES.findIndex((item) => item.id === activeId);

  const chooseFilter = (next) => {
    const matching = next === "all" ? ARTICLES : ARTICLES.filter((item) => item.topic === next);
    setFilter(next);
    if (!matching.some((item) => item.id === activeId)) setActiveId(matching[0].id);
  };

  const onStoryKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % articles.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + articles.length - 1) % articles.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = articles.length - 1;
    else return;
    event.preventDefault();
    setActiveId(articles[next].id);
    collection.current.querySelectorAll("[data-story]")[next].focus({ preventScroll: window.innerWidth < 1024 });
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(".li-preview-cover", { opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0.96, y: reduced ? 0 : 18 }, { opacity: 1, scale: 1, y: 0, duration: reduced ? 0 : 0.65, ease: "power3.out" });
      gsap.fromTo(".li-preview-copy", { opacity: reduced ? 1 : 0, y: reduced ? 0 : 22 }, {
        opacity: 1, y: 0, duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.08, ease: "power3.out",
        onComplete: () => ScrollTrigger.refresh(true),
      });
    }, root.current);
    return () => context.revert();
  }, [activeId, reduced]);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (context) => {
      const items = [...collection.current.children];
      if (reduced) {
        gsap.set(items, { opacity: 1, x: 0, y: 0, scale: 1 });
        return;
      }
      const desktop = context.conditions.desktop;
      items.forEach((item, i) => {
        gsap.fromTo(item, { opacity: 0, x: desktop ? -38 : 0, y: desktop ? 18 : 26, scale: 0.96 }, {
          opacity: 1, x: 0, y: 0, scale: 1, duration: 0.85, delay: desktop ? 0 : i * 0.07, ease: "power3.out",
          scrollTrigger: { trigger: desktop ? item : collection.current, start: "top 92%", toggleActions: "play none none reverse" },
        });
      });
    }, root.current);
    return () => media.revert();
  }, [filter, reduced]);

  useEffect(() => {
    if (reduced) return;
    const buttons = [...collection.current.querySelectorAll("[data-story]")];
    const context = gsap.context(() => {}, root.current);
    context.add("lift", (event) => {
      if (event.pointerType === "touch") return;
      gsap.to(event.currentTarget, { y: -4, x: 3, scale: 1.012, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    });
    context.add("settle", (event) => {
      gsap.to(event.currentTarget, { y: 0, x: 0, scale: 1, duration: 0.45, ease: "power2.out", overwrite: "auto" });
    });
    buttons.forEach((button) => {
      button.addEventListener("pointerenter", context.lift);
      button.addEventListener("pointerleave", context.settle);
    });
    return () => {
      buttons.forEach((button) => {
        button.removeEventListener("pointerenter", context.lift);
        button.removeEventListener("pointerleave", context.settle);
      });
      context.revert();
    };
  }, [filter, reduced]);

  useEffect(() => {
    const list = collection.current;
    let frame;
    const update = () => {
      if (window.innerWidth >= 1024) { list.scrollLeft = 0; return; }
      const selected = list.querySelector('[aria-pressed="true"]')?.parentElement;
      if (!selected) return;
      const left = selected.offsetLeft;
      const right = left + selected.offsetWidth;
      if (left < list.scrollLeft || right > list.scrollLeft + list.clientWidth) list.scrollTo({ left: left - (list.clientWidth - selected.offsetWidth) / 2, behavior: reduced ? "instant" : "smooth" });
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", schedule); };
  }, [activeId, filter, reduced]);

  useEffect(() => {
    const node = preview.current;
    const header = document.querySelector("body > header");
    let frame;
    const update = () => {
      const top = Math.ceil(header?.getBoundingClientRect().height || 0) + 16;
      node.style.setProperty("--li-sticky-top", top + "px");
      node.dataset.sticky = String(window.innerWidth >= 1024 && node.offsetHeight + top + 16 <= window.innerHeight);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(node);
    if (header) observer.observe(header);
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("resize", schedule); };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    let visible = false;
    let loops = [];
    const sync = () => loops.forEach((loop) => loop.paused(!visible || document.hidden));
    const context = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: el.querySelector("header"), start: "top 85%", toggleActions: "play none none reverse" } })
        .from(".li-intro", { opacity: 0, y: 38, duration: 0.95, stagger: 0.1, ease: "power3.out" })
        .from(".li-title-word", { opacity: 0, y: 54, rotationX: -35, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.16, ease: "power3.out" }, 0.1);
      gsap.from(".li-filterbar", { opacity: 0, y: 24, scaleX: 0.95, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: ".li-filterbar", start: "top 90%", toggleActions: "play none none reverse" } });
      gsap.from(".li-cover-scroll", { opacity: 0, y: 56, scale: 0.94, rotationX: 7, transformPerspective: 1000, transformOrigin: "50% 100%", duration: 1.15, ease: "power3.out", scrollTrigger: { trigger: ".li-cover-scroll", start: "top 91%", toggleActions: "play none none reverse" } });
      gsap.from(".li-copy-scroll", { opacity: 0, y: 36, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: ".li-copy-scroll", start: "top 94%", toggleActions: "play none none reverse" } });
      gsap.fromTo(".li-reading-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 40%", scrub: 0.9 } });
      gsap.fromTo(".li-background-ring", { y: -65, scale: 0.88, rotation: -20 }, { y: 65, scale: 1.12, rotation: 20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      const sheen = gsap.timeline({ repeat: -1, repeatDelay: 4, paused: true });
      sheen.fromTo(".li-cover-sheen", { xPercent: -160, opacity: 0 }, { xPercent: 420, opacity: 0.6, duration: 2.4, ease: "power1.inOut" }).set(".li-cover-sheen", { opacity: 0 });
      loops = [
        gsap.to(".li-orbit", { rotation: 360, svgOrigin: "60 60", duration: 14, repeat: -1, ease: "none", paused: true }),
        gsap.to(".li-page", { y: -7, rotation: -4, svgOrigin: "60 60", duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".li-cover-float", { y: -7, rotation: 0.35, transformOrigin: "50% 70%", duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".li-signal", { opacity: 0.35, duration: 1.7, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }),
        gsap.to(".li-flow", { strokeDashoffset: -24, duration: 2, repeat: -1, ease: "none", paused: true }),
        sheen,
      ];
    }, el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); context.revert(); };
  }, [reduced]);

  return (
    <section ref={root} id="latest-insights" aria-labelledby="insights-heading" className={[display.variable, body.variable, "relative isolate scroll-mt-24 overflow-x-clip border-t border-[#E1EBF3] bg-[#FAFCFF] py-12 font-[family-name:var(--li-body)] text-[#123553] sm:py-16 lg:py-20"].join(" ")}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_at_90%_15%,#E3F4FC,transparent_65%)]" />
        <div className="li-background-ring absolute -top-40 -right-44 size-[38rem] rounded-full border border-[#A8CFE7]/25 p-14"><div className="size-full rounded-full border border-[#A8CFE7]/20 p-14"><div className="size-full rounded-full border border-[#A8CFE7]/20" /></div></div>
      </div>
      <div className="container relative mx-auto min-w-0 px-4 sm:px-6">
        <header className="flex min-w-0 flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="min-w-0 max-w-2xl">
            <p className="li-intro mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1686B6]"><span className="h-px w-6 bg-[#00AEEF]" />The Zylo journal</p>
            <h2 id="insights-heading" className="font-[family-name:var(--li-display)] text-[clamp(2.4rem,5vw,4.7rem)] font-semibold leading-[1.04] tracking-tight [overflow-wrap:anywhere]"><span className="li-title-word inline-block max-w-full [overflow-wrap:anywhere]">Latest</span>{" "}<span className="li-title-word inline-block max-w-full text-[#1686B6] [overflow-wrap:anywhere]">insights.</span></h2>
            <p className="li-intro mt-5 max-w-lg text-sm leading-7 text-[#607B91] sm:text-base">Stay informed with our latest articles on technology and digital transformation.</p>
          </div>
          <div className="li-intro flex min-w-0 flex-wrap items-center gap-4 sm:gap-5">
            <JournalGraphic />
            <div className="min-w-0 max-w-[11rem]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#607F98]">Ideas into action</p>
              <p className="mt-2 text-xs leading-6 text-[#6C8599]">Perspectives on data, AI, and the way businesses work.</p>
              <a href="https://zylo-lab.com/blog/" target="_blank" rel="noopener noreferrer" className="group mt-3 inline-flex min-h-10 items-center gap-2 rounded-sm text-xs font-semibold text-[#17508F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]">Visit the journal<Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </header>

        <div className="li-filterbar mt-8 flex min-w-0 flex-wrap items-center justify-between gap-4 border-y border-[#DFEAF2] py-3 sm:mt-10 lg:mt-12">
          <div role="group" aria-label="Filter insights by topic" className="flex min-w-0 flex-wrap gap-1.5">
            {FILTERS.map((item) => <button key={item.id} type="button" onClick={() => chooseFilter(item.id)} aria-pressed={filter === item.id} aria-controls="insights-collection" className={["min-h-11 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1686B6] motion-reduce:transition-none sm:px-4", filter === item.id ? "border-[#B9DBED] bg-[#EAF6FC] text-[#17508F]" : "border-transparent text-[#6A8296] hover:bg-white hover:text-[#17508F]"].join(" ")}>{item.label}</button>)}
          </div>
          <span className="px-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#7A92A5]">{String(articles.length).padStart(2, "0")} stories to explore</span>
        </div>

        <div className="li-workspace mt-7 grid min-w-0 gap-8 sm:mt-9 lg:grid-cols-[1.03fr_0.97fr] lg:items-start lg:gap-10 xl:gap-14">
          <nav aria-labelledby="insights-collection-heading" className="min-w-0 lg:order-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <h3 id="insights-collection-heading" className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#69869B]">Choose your next read</h3>
              <span className="text-[10px] text-[#7C98AC] lg:hidden">Swipe to explore →</span>
            </div>
            <ol ref={collection} id="insights-collection" className="relative flex min-w-0 items-stretch gap-3 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-color:#B9D7E8_transparent] [scrollbar-width:thin] lg:flex-col lg:gap-2 lg:overflow-x-visible lg:pb-0">
              {articles.map((item, i) => {
                const selected = item.id === activeId;
                return <li key={item.id} className="li-collection-item w-[min(78vw,21rem)] shrink-0 lg:w-auto">
                  <button type="button" id={"insight-story-" + item.id} data-story={item.id} aria-pressed={selected} aria-controls="insights-preview" onClick={() => setActiveId(item.id)} onKeyDown={(event) => onStoryKeyDown(event, i)} className={["group relative grid h-full min-h-30 w-full min-w-0 grid-cols-[min(4.5rem,25vw)_1fr] items-start gap-3 overflow-hidden rounded-xl border px-3 py-4 text-left transition-[border-color,background-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[#1686B6] motion-reduce:transition-none sm:min-h-28 lg:grid-cols-[min(6.5rem,10vw)_1fr] lg:gap-4 lg:px-4", selected ? "border-[#9BCFE8] bg-white shadow-[0_8px_30px_-20px_rgba(23,80,143,0.3)]" : "border-transparent bg-transparent hover:border-[#D6E7F1] hover:bg-white/80"].join(" ")}>
                    <span className={["absolute top-5 bottom-5 left-0 w-0.5 rounded-full", selected ? "bg-[#00AEEF]" : "bg-transparent"].join(" ")} aria-hidden="true" />
                    <span className="block min-w-0">
                      <span className="relative block aspect-video overflow-hidden rounded-md border border-[#E4EDF4] bg-white"><Image src={item.image} alt="" fill sizes="(min-width: 1024px) 104px, 72px" className="object-contain" /></span>
                      <span className={["mt-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.1em]", selected ? "text-[#1686B6]" : "text-[#8AA1B2]"].join(" ")} aria-hidden="true"><span>{String(ARTICLES.indexOf(item) + 1).padStart(2, "0")}</span><span className="h-px flex-1 bg-current opacity-30" /></span>
                    </span>
                    <span className="block min-w-0">
                      <time dateTime={item.dateTime} className="mb-2 block text-[10px] leading-4 text-[#7A94A8]">{item.date}</time>
                      <span className="block text-[13px] font-semibold leading-[1.6] text-[#234B6B] [overflow-wrap:anywhere] sm:text-sm">{item.title}</span>
                      <span className={["mt-2 inline-flex items-center gap-2 text-[10px] font-medium", selected ? "text-[#1686B6]" : "text-[#7B97AB]"].join(" ")} aria-hidden="true">{selected ? "In your preview" : "Preview story"}<Arrow className="size-3 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></span>
                    </span>
                  </button>
                </li>;
              })}
            </ol>
            <div className="mt-5 hidden items-center gap-3 px-2 lg:flex" aria-hidden="true"><svg viewBox="0 0 100 12" className="h-3 w-24 shrink-0" fill="none"><path d="M3 6h94" stroke="#D5E7F2" /><path className="li-flow" d="M3 6h94" stroke="#46A7D1" strokeDasharray="3 9" /><circle cx="3" cy="6" r="2" fill="#46A7D1" /><circle cx="97" cy="6" r="2" fill="#46A7D1" /></svg><span className="text-[10px] leading-5 text-[#7A95A9]">Fresh perspectives. Practical thinking.</span></div>
          </nav>

          <article ref={preview} id="insights-preview" aria-labelledby={"insight-title-" + article.id} className="relative min-w-0 self-start lg:order-1 lg:data-[sticky=true]:sticky lg:data-[sticky=true]:top-[var(--li-sticky-top,6rem)]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1686B6]"><span className="size-1.5 rounded-full bg-[#00AEEF]" />{activeIndex === 0 ? "Featured story" : "Selected story"}</p>
              <span className="text-[10px] tabular-nums text-[#7A94A8]" aria-hidden="true">{String(activeIndex + 1).padStart(2, "0")} <span className="px-1 text-[#B2C9D9]">/</span> 06</span>
            </div>
            <div className="li-cover-scroll">
              <div className="li-cover-float">
                <div className="li-preview-cover overflow-hidden rounded-2xl border border-[#D6E7F1] bg-white p-1.5 shadow-[0_18px_50px_-35px_rgba(23,80,143,0.22)] sm:p-2">
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-[#F3F9FF]">
                    <Image key={article.id} src={article.image} alt={"Cover illustration for “" + article.title + "”"} fill sizes="(min-width: 1536px) 730px, (min-width: 1024px) 48vw, 100vw" className="object-contain" />
                    <span className="li-cover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/75 to-transparent opacity-0" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
            <div className="li-copy-scroll">
            <div className="li-preview-copy px-1">
              <div className="mt-5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[10px] leading-5 text-[#7C94A7]"><time dateTime={article.dateTime}>{article.date}</time><span className="size-0.5 rounded-full bg-[#9FBBCE]" aria-hidden="true" /><span>{article.time}</span></div>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">{article.categories.map((category) => <span key={category} className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#1686B6]">{category}</span>)}</div>
              <h3 id={"insight-title-" + article.id} className="mt-3 font-[family-name:var(--li-display)] text-[clamp(1.6rem,2.5vw,2.3rem)] font-semibold leading-[1.15] tracking-tight text-[#153D5D] [overflow-wrap:anywhere]">{article.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#617D93] [overflow-wrap:anywhere]">{article.excerpt}</p>
              <a href={article.href} target="_blank" rel="noopener noreferrer" className="group mt-5 inline-flex min-h-11 max-w-full items-center gap-4 rounded-lg border border-[#BBD9EB] bg-white px-4 py-3 text-xs font-semibold text-[#17508F] transition-colors hover:border-[#1686B6] hover:bg-[#EAF6FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none"><span className="min-w-0 break-words">Read the full article</span><Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            </div>
          </article>
        </div>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{articles.length} articles. Previewing: {article.title}</p>
        <div className="mt-9 h-px overflow-hidden bg-[#DDEAF3] sm:mt-12" aria-hidden="true"><div className="li-reading-progress h-full origin-left bg-[#00AEEF]" /></div>
      </div>
    </section>
  );
}
