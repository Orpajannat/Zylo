import Image from "next/image";
import Link from "next/link";
import FeaturedStory from "./FeaturedStory";
import { Arrow, containerClass, Eyebrow, Words } from "./BlogUI";
import { articles } from "./blogData";

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return <>
    <section data-bl-hero aria-labelledby="blog-heading" className="relative isolate overflow-hidden bg-[#f0f7fc] pt-7 sm:pt-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10"><Image src="/image/blog/technology-journal.webp" alt="" fill preload sizes="100vw" className="object-cover object-[70%_center]" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,252,255,.98)_0%,rgba(248,252,255,.95)_35%,rgba(239,248,255,.6)_75%,rgba(239,248,255,.4)_100%)]" /><div className="absolute inset-0 bg-white/30 lg:hidden" /><div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#f0f7fc] to-transparent" /></div>
      <div className={containerClass}>
        <div data-bl-reveal className="flex flex-wrap items-center justify-between gap-3"><nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600"><Link href="/" className="py-2 hover:text-sky-700">Zylo</Link><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav><button type="button" aria-pressed={paused} onClick={onToggleMotion} className="inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-sky-200 bg-white/85 px-4 text-[11px] font-medium text-sky-900 hover:bg-white motion-reduce:hidden"><svg viewBox="0 0 16 16" fill="currentColor" className="size-3" aria-hidden="true">{paused ? <path d="m5 3 8 5-8 5V3Z" /> : <path d="M4 3h3v10H4V3Zm5 0h3v10H9V3Z" />}</svg>{paused ? "Resume motion" : "Pause motion"}</button></div>
        <div data-bl-hero-content className="grid gap-10 py-12 sm:py-16 lg:min-h-[610px] lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14">
          <div className="min-w-0"><div data-bl-reveal><Eyebrow>The Zylo journal</Eyebrow></div><h1 id="blog-heading" aria-label="Ideas for what’s next." className={`${displayClass} mt-6 text-[clamp(44px,6.4vw,96px)] leading-[1.02] font-medium tracking-[-.06em]`}><span className="block"><Words text="Ideas for" /></span><span className="block text-sky-600"><Words text="what’s next." /></span></h1><p data-bl-reveal className="mt-6 max-w-[460px] text-sm leading-[1.9] text-slate-600 sm:text-base">Perspectives on data, AI, and the technology shaping better business decisions. A place to explore, question, and see what comes next.</p><a data-bl-reveal data-bl-button href="#article-library" onClick={event => onJump(event, "article-library")} className="mt-8 inline-flex min-h-12 items-center gap-6 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800">Explore the journal<Arrow className="size-4 shrink-0" /></a></div>
          <FeaturedStory displayClass={displayClass} />
        </div>
      </div>
    </section>
    <section aria-label="About the journal" className="border-y border-slate-100 bg-white py-5 sm:py-6"><div className={`${containerClass} flex flex-wrap items-center justify-between gap-4`}><div><p className="text-xs font-medium text-slate-700">Business intelligence · Cloud solutions · Enterprise systems</p><p className="mt-2 text-[10px] text-slate-500">{articles.length} perspectives to explore. Find your next read.</p></div><Link href="/contact#contact-form" className="inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800">Turn ideas into action<Arrow className="size-4" /></Link></div></section>
  </>;
}
