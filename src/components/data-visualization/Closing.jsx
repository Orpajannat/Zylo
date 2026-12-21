import Link from "next/link";
import { Eyebrow, focus, Icon, Section, Words } from "./VisualUI";

const related = [
  { label: "Data Strategy", href: "/services/data-ai-strategy/data-strategy" },
  { label: "AI Strategy", href: "/services/data-ai-strategy/ai-strategy" },
  { label: "Microsoft Cloud", href: "/services/cloud-services/microsoft" },
  { label: "Odoo ERP", href: "/services/erp-implementation/odoo" },
  { label: "Integration Services", href: "/services#service-integration" },
];

export default function Closing({ displayClass }) {
  return <>
    <Section data-dv-section aria-labelledby="visual-contact-heading" className="relative overflow-hidden bg-[#dff3fc]">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -right-24 size-[440px] -translate-y-1/2 rounded-full border border-sky-300/40 p-12"><div className="h-full w-full rounded-full border border-sky-300/40 p-12"><div className="h-full w-full rounded-full border border-sky-300/40" /></div></div>
      <div className="relative grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
        <div><div data-dv-reveal><Eyebrow>Start with the view you are missing</Eyebrow></div><h2 id="visual-contact-heading" aria-label="What would a clearer view make possible?" className={`${displayClass} mt-6 max-w-[800px] text-[clamp(38px,5.3vw,76px)] leading-[1.06] font-medium tracking-[-.055em]`}><Words text="What would a clearer view make possible?" /></h2></div>
        <div data-dv-reveal><p className="max-w-[380px] text-sm leading-[1.9] text-sky-950/75">Tell us about the reports you rely on, the systems behind them, and the decisions you want to improve.</p><div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"><Link data-dv-button href="/contact?interest=Data%20Visualization#contact-form" className={`inline-flex min-h-12 items-center gap-5 rounded-lg bg-[#0b293e] px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800 ${focus}`}>Book a consultation<Icon className="size-4 shrink-0" /></Link><Link href="/contact?interest=Data%20Visualization#contact-form" aria-label="Request a data visualization demo" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 hover:text-sky-600 ${focus}`}>Discuss a demo<Icon className="size-4" /></Link><Link href="/case-studies" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 hover:text-sky-600 ${focus}`}>See our work<Icon className="size-4" /></Link></div></div>
      </div>
    </Section>
    <Section data-dv-section aria-labelledby="related-heading" className="bg-[#f8fafb]">
      <div data-dv-reveal className="mb-6 flex flex-wrap items-center justify-between gap-4"><h2 id="related-heading" className={`${displayClass} text-2xl font-medium tracking-[-.035em] sm:text-3xl`}>Keep the bigger picture connected.</h2><Link href="/services" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 hover:text-sky-600 ${focus}`}>All services<Icon className="size-4" /></Link></div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{related.map(item => <li data-dv-reveal key={item.href}><Link data-dv-service href={item.href} className={`flex min-h-20 items-center justify-between gap-5 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-sky-900 hover:border-sky-400 hover:bg-sky-50 ${focus}`}><span>{item.label}</span><Icon className="size-4 shrink-0 text-sky-600" /></Link></li>)}</ul>
    </Section>
  </>;
}