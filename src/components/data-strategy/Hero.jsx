import Link from "next/link";
import DecisionMap from "./DecisionMap";
import { container, Eyebrow, focus, Icon, Words } from "./StrategyUI";

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return <section data-ds-hero aria-labelledby="data-strategy-heading" className="relative pt-9 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
    <div className={container}>
      <div data-ds-reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-sky-800/75"><Link href="/" className={`py-2 hover:text-sky-600 ${focus}`}>Zylo</Link><span aria-hidden="true">/</span><Link href="/services" className={`py-2 hover:text-sky-600 ${focus}`}>Services</Link><span aria-hidden="true">/</span><span aria-current="page">Data Strategy</span></nav>
        <button type="button" aria-pressed={paused} onClick={onToggleMotion} className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border border-sky-200 bg-white/80 px-4 text-[11px] font-medium text-sky-800 backdrop-blur-sm motion-reduce:hidden ${focus}`}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{paused ? "Resume motion" : "Pause motion"}</button>
      </div>
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
        <div className="min-w-0"><div data-ds-reveal><Eyebrow>Data Strategy</Eyebrow></div><h1 id="data-strategy-heading" aria-label="Give your data a direction." className={`${displayClass} mt-6 text-[clamp(43px,6.8vw,100px)] leading-[.98] font-medium tracking-[-.065em]`}><span className="block"><Words text="Give your data" /></span><span className="block text-sky-500"><Words text="a direction." /></span></h1><p data-ds-reveal className="mt-7 max-w-[480px] text-sm leading-[1.9] text-sky-950/80 sm:text-base">Connect your information to the decisions that move your business forward. Build a practical path from raw data to useful insight.</p><div data-ds-reveal className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><Link href="/contact?interest=Data%20Strategy#contact-form" className={`group inline-flex min-h-12 items-center gap-6 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 ${focus}`}>Plan your next move<Icon className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link><a href="#analytics-capabilities" onClick={event => onJump(event, "analytics-capabilities")} className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 ${focus}`}>Explore the approach<span aria-hidden="true">↓</span></a></div></div>
        <div data-ds-hero-art><DecisionMap /></div>
      </div>
      <ul data-ds-reveal className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 border-y border-sky-200/80 py-7 sm:mt-16 lg:mt-20 lg:grid-cols-4">
        {[["Real-time visibility", "Dashboards & timely alerts"], ["Predictive thinking", "Forecasts & emerging trends"], ["Reporting that fits", "Your measures, clearly presented"], ["Connected information", "A view across your sources"]].map(([title, text]) => <li key={title} className="min-w-0"><div className="mb-3 h-1 w-5 rounded-full bg-sky-400" aria-hidden="true" /><p className="text-xs font-semibold text-sky-900 sm:text-sm">{title}</p><p className="mt-1.5 text-[11px] leading-relaxed text-sky-800/75">{text}</p></li>)}
      </ul>
    </div>
  </section>;
}
