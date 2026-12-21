import Image from "next/image";
import Link from "next/link";
import DecisionMap from "./DecisionMap";
import { container, Eyebrow, focus, Icon, Words } from "./CloudUI";

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return <section data-ms-hero aria-labelledby="microsoft-heading" className="relative isolate overflow-hidden bg-[#eef7fc] pt-7 pb-8 sm:pt-10 sm:pb-12">
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <Image src="/image/microsoft/cloud-infrastructure.webp" alt="" fill preload sizes="100vw" className="object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,252,255,.98)_0%,rgba(248,252,255,.94)_30%,rgba(239,248,255,.55)_65%,rgba(239,248,255,.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#eef7fc] to-transparent" />
    </div>
    <div className={container}>
      <div data-ms-reveal className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600"><Link href="/" className={`py-2 ${focus}`}>Zylo</Link><span aria-hidden="true">/</span><Link href="/services" className={`py-2 ${focus}`}>Services</Link><span aria-hidden="true">/</span><span aria-current="page">Microsoft</span></nav>
        <button type="button" aria-pressed={paused} onClick={onToggleMotion} className={`inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-sky-200 bg-white/85 px-4 text-[11px] font-medium text-sky-900 motion-reduce:hidden ${focus}`}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{paused ? "Resume motion" : "Pause motion"}</button>
      </div>
      <div data-ms-hero-content className="grid gap-10 py-12 sm:py-16 lg:min-h-[590px] lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-10 lg:py-16">
        <div className="min-w-0">
          <div data-ms-reveal><Eyebrow>Microsoft Cloud Services</Eyebrow></div>
          <h1 id="microsoft-heading" aria-label="Build on Microsoft Cloud." className={`${displayClass} mt-6 text-[clamp(43px,6vw,88px)] leading-[1.02] font-medium tracking-[-.06em]`}><span className="block"><Words text="Build on" /></span><span className="block text-sky-600"><Words text="Microsoft Cloud." /></span></h1>
          <p data-ms-reveal className="mt-6 max-w-[510px] text-sm leading-[1.9] text-slate-600 sm:text-base">Connect infrastructure, data, security, and modern work around the needs of your business. Shape an Azure cloud environment that supports today’s operations and the workloads ahead.</p>
          <div data-ms-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link data-ms-button href="/contact?interest=Microsoft%20Cloud#contact-form" className={`inline-flex min-h-12 items-center gap-5 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800 ${focus}`}>Plan your cloud move<Icon className="size-4 shrink-0" /></Link>
            <a href="#cloud-capabilities" onClick={event => onJump(event, "cloud-capabilities")} className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-900 ${focus}`}>Explore the approach<span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div data-ms-hero-art className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-white bg-white/95 shadow-[0_20px_65px_-35px_#0c4a6e70] lg:mt-20 lg:self-end">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"><p className="text-[10px] font-semibold tracking-[.12em] text-slate-600 uppercase">Your cloud, connected</p><span className="rounded-md bg-sky-50 px-2.5 py-1 text-[10px] font-medium text-sky-800">Azure</span></div>
          <DecisionMap />
        </div>
      </div>
      <ul data-ms-reveal className="grid grid-cols-2 gap-x-5 gap-y-6 rounded-xl border border-white bg-white/90 p-5 sm:p-7 lg:grid-cols-4 lg:gap-8">{[["route", "Azure migration", "A considered path to the cloud"], ["people", "Microsoft 365", "Connected modern work"], ["shield", "Security & governance", "Access and control in the design"], ["support", "Managed operations", "Ownership beyond deployment"]].map(([icon, title, text]) => <li key={title} className="flex min-w-0 flex-col gap-3 sm:flex-row"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700"><Icon name={icon} className="size-4" /></span><div><p className="text-xs font-semibold text-slate-900 sm:text-sm">{title}</p><p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{text}</p></div></li>)}</ul>
    </div>
  </section>;
}
