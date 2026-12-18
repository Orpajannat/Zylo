import Link from "next/link";
import Image from "next/image";
import { Arrow, containerClass } from "./ServicesUI";
import { outcomes } from "./servicesData";

const goalLabels = {
  insight: "Data & business intelligence",
  platforms: "Data platforms & Microsoft Cloud",
  connected: "Odoo ERP & systems integration",
};

export default function Hero({ displayClass, paused, onToggleMotion, onSelectOutcome }) {
  return <section data-services-hero aria-labelledby="services-heading" className="relative isolate overflow-hidden bg-[#e7eff3] text-[#173c50]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div data-services-backdrop className="absolute inset-0">
        <Image src="/image/services-page/cloud-infrastructure.webp" alt="" fill preload sizes="100vw" className="object-cover object-[65%_center] lg:object-center" />
      </div>
      <div className="absolute inset-0 bg-linear-to-r from-[#edf4f8]/95 via-[#edf4f8]/80 to-[#edf4f8]/30 lg:from-[#edf4f8]/90 lg:via-[#edf4f8]/60 lg:to-transparent" />
    </div>

    <div className={containerClass}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#28556c]/15 py-4 sm:py-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-xs text-[#527182]">
          <Link href="/" className="rounded-sm py-2 transition-colors hover:text-[#007fa3] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0084a8]">Zylo</Link>
          <span aria-hidden="true" className="text-[#7d99a7]">/</span>
          <span aria-current="page" className="font-medium text-[#244f65]">Services</span>
        </nav>
        <button type="button" data-services-motion aria-label={paused ? "Resume ambient animation" : "Pause ambient animation"} aria-pressed={paused} onClick={onToggleMotion} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3.5 text-[11px] text-[#355f72] backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0084a8] motion-reduce:hidden">
          <svg aria-hidden="true" className="size-2.5" viewBox="0 0 24 24" fill="currentColor">{paused ? <path d="m8 5 12 7-12 7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>
          {paused ? "Resume motion" : "Pause motion"}
        </button>
        <span className="hidden rounded-full bg-white/70 px-3 py-2 text-[11px] text-[#355f72] motion-reduce:inline">Motion off</span>
      </div>

      <div className="grid min-w-0 gap-8 py-12 sm:py-16 lg:min-h-[35rem] lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-12 lg:py-20 xl:min-h-[37rem]">
        <div className="min-w-0 max-w-[45rem] lg:pb-2">
          <p data-services-intro className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.16em] text-[#37728a] uppercase sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#008caf]" />Technology with a business purpose
          </p>
          <h1 id="services-heading" className={`${displayClass} mt-6 text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[1.02] font-medium tracking-[-0.065em]`}>
            <span className="block"><span data-services-title className="inline-block">Your next</span>{" "}<span data-services-title className="inline-block">move.</span></span>
            <span data-services-title className="inline-block text-[#007fa5]">Engineered.</span>
          </h1>
          <p data-services-intro className="mt-6 max-w-[44ch] text-sm leading-7 text-[#486879] sm:text-base sm:leading-8">We bring data, cloud, and business systems together, helping your team make better decisions and work with greater clarity.</p>
          <div data-services-intro className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
            <a href="#service-outcomes" className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#007fa5] px-5 py-3 text-xs font-semibold text-white shadow-[0_6px_16px_#007fa518] transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:bg-[#086a89] hover:shadow-[0_10px_22px_#007fa526] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0084a8] motion-reduce:translate-y-0 motion-reduce:transition-none sm:gap-6 sm:text-sm">Find your solution <Arrow className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:translate-x-0 motion-reduce:transition-none" /></a>
            <Link href="/contact#contact-form" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#668696]/35 bg-white/60 px-5 py-3 text-xs font-semibold text-[#244f65] backdrop-blur-sm transition-[background-color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-[#588fa3] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0084a8] motion-reduce:translate-y-0 motion-reduce:transition-none sm:text-sm">Talk to an expert <Arrow diagonal className="size-4" /></Link>
          </div>
          <p data-services-intro className="mt-7 flex items-center gap-2.5 text-[11px] leading-5 text-[#527182]"><svg aria-hidden="true" className="size-4 shrink-0 text-[#128599]" viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>From the first conversation to a confident handover.</p>
        </div>

        <aside data-services-intro aria-labelledby="services-approach-heading" className="hidden rounded-2xl border border-white/90 bg-white/90 p-6 shadow-[0_16px_48px_#173c5012] backdrop-blur-md lg:block">
          <p className="text-[10px] font-semibold tracking-[0.14em] text-[#618492] uppercase">A connected approach</p>
          <h2 id="services-approach-heading" className={`${displayClass} mt-3 text-2xl leading-tight font-medium tracking-[-0.035em] text-[#244c60]`}>Built around the way you work.</h2>
          <p className="mt-3 text-xs leading-6 text-[#5d7b89]">Strategy, engineering, and implementation, connected to your everyday business.</p>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#dbe7ec] pt-5 text-[10px] font-medium text-[#3b7084]">{["Data & AI", "Cloud", "ERP & integration"].map(label => <span key={label} className="rounded-md bg-[#eff5f7] px-2.5 py-1.5">{label}</span>)}</div>
        </aside>
      </div>

      <div className="grid grid-cols-1 border-t border-[#28556c]/15 bg-white/65 backdrop-blur-md sm:grid-cols-3">
        {outcomes.map((outcome, index) => <a data-services-intro key={outcome.key} href="#service-outcomes" onClick={() => onSelectOutcome(outcome.key)} className={`group flex min-h-20 items-center justify-between gap-3 px-4 py-5 transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[#0084a8] motion-reduce:transition-none sm:px-5 lg:px-7 lg:py-6 ${index ? "border-t border-[#28556c]/10 sm:border-t-0 sm:border-l" : ""}`}>
          <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:translate-x-0 motion-reduce:transition-none"><span className={`${displayClass} block text-lg leading-tight font-medium tracking-[-0.025em] text-[#244f65] lg:text-xl`}>{outcome.short}</span><span className="mt-1 hidden text-[11px] leading-5 text-[#5e7d8c] lg:block">{goalLabels[outcome.key]}</span></span>
          <Arrow diagonal className="size-4 shrink-0 text-[#31839e] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:translate-0 motion-reduce:transition-none" />
        </a>)}
      </div>
    </div>
  </section>;
}
