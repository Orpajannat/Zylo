import Image from "next/image";
import Link from "next/link";
import DecisionMap from "./DecisionMap";
import { container, Eyebrow, focus, Icon, Words } from "./StrategyUI";

const outcomes = [
  ["bars", "Real-time visibility", "Dashboards & timely alerts"],
  ["trend", "Predictive thinking", "Forecasts & emerging trends"],
  ["target", "Reporting that fits", "Your measures, clearly presented"],
  ["layers", "Connected information", "A view across your sources"],
];

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return <section data-ds-hero aria-labelledby="data-strategy-heading" className="relative bg-[#eef7fc] text-sky-950">
    <div className="relative isolate overflow-hidden">
      <div data-ds-hero-background aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 w-full md:w-[70%] md:[mask-image:linear-gradient(to_right,transparent,black_20%)]"><Image src="/image/data-strategy/analytics-workspace-photo.webp" alt="" fill sizes="(min-width: 768px) 70vw, 180vw" preload className="object-cover object-[35%_center] md:object-center" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f7fbfffa_0%,#f7fbfff0_35%,#f7fbffad_70%,#f7fbff66_100%)] md:bg-[linear-gradient(90deg,#f7fbfffc_0%,#f7fbfff2_30%,#f7fbffcc_48%,#f7fbff59_70%,#f7fbff26_100%)]" />
        <div className="absolute inset-0 bg-linear-to-t from-[#eef7fc]/40 via-transparent to-white/15" />
      </div>
      <div className={`${container} relative pt-6 sm:pt-8`}>
        <div data-ds-reveal className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600"><Link href="/" className={`py-2 hover:text-sky-700 ${focus}`}>Zylo</Link><span aria-hidden="true">/</span><Link href="/services" className={`py-2 hover:text-sky-700 ${focus}`}>Services</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-sky-950">Data Strategy</span></nav>
          <button type="button" aria-pressed={paused} onClick={onToggleMotion} className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border border-sky-200 bg-white/80 px-4 text-[11px] font-medium text-slate-700 transition-colors hover:bg-sky-50 motion-reduce:hidden ${focus}`}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{paused ? "Resume motion" : "Pause motion"}</button>
        </div>
        <div data-ds-hero-content className="grid min-h-[640px] items-center gap-10 pt-12 pb-16 sm:min-h-[620px] sm:pt-14 sm:pb-20 lg:min-h-[580px] lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:pt-16 lg:pb-16">
          <div className="min-w-0">
            <div data-ds-reveal><Eyebrow>Clarity starts with a strategy</Eyebrow></div>
            <h1 id="data-strategy-heading" aria-label="Give your data a direction." className={`${displayClass} mt-6 text-[clamp(44px,6.1vw,88px)] leading-[1.02] font-medium tracking-[-.06em]`}><span className="block"><Words text="Give your data" /></span><span className="block text-sky-600"><Words text="a direction." /></span></h1>
            <p data-ds-reveal className="mt-6 max-w-[445px] text-sm leading-[1.9] text-slate-700 sm:text-base">Connect your information to the decisions that move your business forward. A practical path from raw data to useful insight.</p>
            <div data-ds-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link data-ds-button href="/contact?interest=Data%20Strategy#contact-form" className={`group inline-flex min-h-12 items-center gap-5 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-sky-950 transition-colors hover:bg-sky-300 ${focus}`}>Plan your next move<Icon className="size-4 motion-reduce:transform-none" /></Link>
              <a href="#analytics-capabilities" onClick={event => onJump(event, "analytics-capabilities")} className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-900 hover:text-sky-600 ${focus}`}>Explore the approach<span aria-hidden="true">↓</span></a>
            </div>
            <p data-ds-reveal className="mt-8 flex items-center gap-2 text-[11px] leading-relaxed text-slate-600"><Icon name="check" className="size-3.5 shrink-0 text-sky-600" />Business-led. Connected by design. Built for your people.</p>
          </div>
          <div data-ds-hero-art className="relative hidden w-full min-w-0 max-w-[420px] self-end justify-self-end rounded-2xl border border-white/25 bg-[#09263b]/85 p-3 shadow-[0_20px_60px_-25px_#0008] backdrop-blur-md lg:block">
            <div className="flex items-center justify-between gap-3 px-3 pt-2 pb-4 text-[9px] font-medium tracking-[.16em] text-sky-200 uppercase"><span>Your data. A clearer picture.</span><span className="flex gap-1.5" aria-hidden="true"><span className="size-1.5 rounded-full bg-sky-400" /><span className="size-1.5 rounded-full bg-sky-400/40" /><span className="size-1.5 rounded-full bg-sky-400/20" /></span></div>
            <div className="rounded-lg px-1"><DecisionMap /></div>
          </div>
        </div>
      </div>
    </div>
    <div className="relative border-t border-sky-200/70 bg-[#f0f7fb]">
      <ul data-ds-outcomes className={`${container} grid grid-cols-2 gap-x-6 gap-y-7 py-7 sm:py-8 lg:grid-cols-4 lg:gap-8`}>{outcomes.map(([icon, title, text]) => <li key={title} className="flex min-w-0 items-start gap-3"><Icon name={icon} className="mt-0.5 hidden size-5 shrink-0 text-sky-600 sm:block" /><div><p className="text-xs font-semibold text-sky-950 sm:text-sm">{title}</p><p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{text}</p></div></li>)}</ul>
    </div>
  </section>;
}
