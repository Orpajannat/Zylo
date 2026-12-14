"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { articles, categories, categoryLabel } from "./blogData";
import ArticleCard from "./ArticleCard";
import { containerClass, Eyebrow } from "./BlogUI";

export default function ArticleLibrary({ displayClass }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(6);
  const root = useRef(null);
  const focusNew = useRef(null);
  const searchId = useId();
  const search = query.trim().toLowerCase();
  const matching = articles.filter((article) => (category === "all" || article.categories.includes(category)) && `${article.title} ${article.excerpt} ${article.categories.map(categoryLabel).join(" ")}`.toLowerCase().includes(search));
  const visible = matching.slice(0, limit);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.querySelectorAll("[data-bl-card]").forEach((card) => gsap.from(card, { y: 40, opacity: 0, scale: .97, rotationX: -5, transformPerspective: 1000, duration: .8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 96%", once: true } }));
    }, section);
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (focusNew.current !== null) {
        const card = section.querySelectorAll("[data-bl-card]")[focusNew.current];
        card?.querySelector("h3 a")?.focus({ preventScroll: true });
        card?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        focusNew.current = null;
      }
    });
    return () => { cancelAnimationFrame(frame); media.revert(); };
  }, [category, query, limit]);

  const reset = () => { setCategory("all"); setQuery(""); setLimit(6); focusNew.current = null; };

  return <section ref={root} data-bl-library id="article-library" tabIndex={-1} aria-labelledby="article-library-heading" className="relative scroll-mt-28 pt-8 pb-16 outline-none sm:pt-12 sm:pb-24"><div className={containerClass}><div data-bl-reveal className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16"><div><Eyebrow>Browse the journal</Eyebrow><h2 id="article-library-heading" className={`${displayClass} mt-5 text-[clamp(32px,4vw,58px)] leading-[1.04] font-medium tracking-[-.05em]`}>Fresh thinking.<br /><span className="text-sky-600">Useful perspectives.</span></h2></div><div role="search" aria-label="Search blog articles" className="w-full max-w-[460px] lg:justify-self-end"><label htmlFor={searchId} className="mb-2.5 block text-[10px] font-semibold tracking-[.1em] text-sky-700 uppercase">Find your next read</label><div className="relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-sky-500" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input id={searchId} type="search" aria-label="Search articles" placeholder="Search topics, ideas, and guides…" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(6); }} className="min-h-12 w-full min-w-0 rounded-full border border-sky-200 bg-white/80 py-3 pr-4 pl-12 text-sm text-sky-950 backdrop-blur-sm outline-none placeholder:text-sky-800/50 focus:border-sky-500 focus:ring-2 focus:ring-sky-200" /></div></div></div><div className="mt-8 border-b border-sky-200/80 pb-6 sm:mt-10"><div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">{categories.map((item) => <button key={item.key} type="button" aria-pressed={category === item.key} aria-controls="blog-results" onClick={() => { setCategory(item.key); setLimit(6); }} className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none ${category === item.key ? "border-sky-600 bg-sky-600 text-white" : "border-sky-200 bg-white/70 text-sky-800 backdrop-blur-sm hover:border-sky-500 hover:bg-white"}`}>{item.label}</button>)}</div></div><div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-4"><p aria-live="polite" aria-atomic="true" className="text-[11px] font-medium text-sky-800/70">Showing {visible.length} of {matching.length} {matching.length === 1 ? "article" : "articles"}</p>{(category !== "all" || query) && <button type="button" onClick={reset} className="min-h-11 rounded-sm px-1 text-xs font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">Reset filters</button>}</div><div id="blog-results" data-bl-grid className="grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-3">{visible.map((article) => <ArticleCard key={article.key} article={article} displayClass={displayClass} />)}</div>{!matching.length && <div className="rounded-[24px] border border-sky-100 bg-white/80 px-6 py-14 text-center backdrop-blur-md"><h3 className={`${displayClass} text-2xl font-medium tracking-tight`}>No articles found</h3><p className="mx-auto mt-3 max-w-[390px] text-sm leading-relaxed text-sky-900/65">Try a different search or explore the full collection.</p><button type="button" onClick={reset} className="mt-6 min-h-11 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">Show all articles</button></div>}{visible.length < matching.length && <div className="mt-8 flex justify-center sm:mt-10"><button type="button" onClick={() => { focusNew.current = visible.length; setLimit((previous) => previous + 6); }} className="inline-flex min-h-12 items-center gap-5 rounded-full border border-sky-300 bg-white/80 px-6 py-3 text-sm font-semibold text-sky-800 backdrop-blur-sm transition-colors hover:border-sky-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none">Show more articles<span className="text-sky-500" aria-hidden="true">↓</span></button></div>}</div></section>;
}
