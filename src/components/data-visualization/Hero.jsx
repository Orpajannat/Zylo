import Image from "next/image";
import Link from "next/link";
import DecisionMap from "./DecisionMap";
import { container, Eyebrow, focus, Icon, Words } from "./VisualUI";

const outcomes = [
  ["layers", "Connected sources", "A shared reporting foundation"],
  ["bars", "Clearer measures", "KPIs in your business context"],
  ["route", "Purposeful refresh", "A view that fits the decision"],
  ["shield", "Role-based access", "The right view for each team"],
];

// Stacked layouts crop a tall hero from a landscape photo, so they need extra pixels.
const backgroundSizes = "(min-width: 1536px) 100vw, (min-width: 768px) 2000px, 1700px";

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return <section data-dv-hero aria-labelledby="visualization-heading" className="relative bg-[#edf7fc] text-sky-950">
    <div className="relative isolate overflow-hidden">
      <div data-dv-hero-background aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/image/data-visualization/dashboard-workspace-realistic.webp" alt="" fill sizes={backgroundSizes} preload className="object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f4fbfffa_0%,#f4fbffe6_50%,#f4fbffb3_100%)] md:bg-[linear-gradient(90deg,#f4fbfffc_0%,#f4fbfff2_40%,#f4fbffcc_65%,#f4fbff80_100%)]" />
      </div>
      <div className={`${container} relative pt-6 sm:pt-8`}>
        <div data-dv-reveal className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600"><Link href="/" className={`py-2 hover:text-sky-700 ${focus}`}>Zylo</Link><span aria-hidden="true">/</span><Link href="/services" className={`py-2 hover:text-sky-700 ${focus}`}>Services</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-sky-950">Data Visualization</span></nav>
          <button type="button" aria-pressed={paused} onClick={onToggleMotion} className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border border-sky-200 bg-white/85 px-4 text-[11px] font-medium text-slate-700 hover:bg-sky-50 motion-reduce:hidden ${focus}`}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{paused ? "Resume motion" : "Pause motion"}</button>
        </div>
        <div data-dv-hero-content className="grid items-center gap-10 pt-12 pb-14 sm:py-16 lg:min-h-[620px] lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-16">
          <div className="min-w-0">
            <div data-dv-reveal><Eyebrow>Data Visualization · Power BI</Eyebrow></div>
            <h1 id="visualization-heading" aria-label="See the story. Act with clarity." className={`${displayClass} mt-6 text-[clamp(44px,5.7vw,82px)] leading-[1.02] font-medium tracking-[-.06em]`}><span className="block"><Words text="See the story." /></span><span className="block text-sky-600"><Words text="Act with clarity." /></span></h1>
            <p data-dv-reveal className="mt-6 max-w-[475px] text-sm leading-[1.9] text-slate-700 sm:text-base">Bring spreadsheets, ERP, and business systems into a clearer view. Create Power BI dashboards that connect the information your team has with the decisions it needs to make.</p>
            <div data-dv-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><Link data-dv-button href="/contact?interest=Data%20Visualization#contact-form" className={`inline-flex min-h-12 items-center gap-5 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-sky-950 hover:bg-sky-300 ${focus}`}>Plan your dashboard<Icon className="size-4 shrink-0" /></Link><a href="#visualization-capabilities" onClick={event => onJump(event, "visualization-capabilities")} className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-900 hover:text-sky-600 ${focus}`}>Explore the approach<span aria-hidden="true">↓</span></a></div>
            <p data-dv-reveal className="mt-8 flex items-start gap-2 text-[11px] leading-relaxed text-slate-600"><Icon name="check" className="mt-px size-3.5 shrink-0 text-sky-600" />Your measures. Your context. A view built around your team.</p>
          </div>
          <div data-dv-hero-art className="min-w-0">
            <DecisionMap paused={paused} />
          </div>
        </div>
      </div>
    </div>
    <div className="border-y border-sky-200/70 bg-white"><ul data-dv-reveal className={`${container} grid grid-cols-2 gap-x-5 gap-y-7 py-7 sm:py-8 lg:grid-cols-4 lg:gap-8`}>{outcomes.map(([icon, title, text]) => <li key={title} className="flex min-w-0 items-start gap-3"><Icon name={icon} className="mt-0.5 hidden size-5 shrink-0 text-sky-600 sm:block" /><div><p className="text-xs font-semibold text-sky-950 sm:text-sm">{title}</p><p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{text}</p></div></li>)}</ul></div>
  </section>;
}
