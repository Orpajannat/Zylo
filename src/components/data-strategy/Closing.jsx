import Link from "next/link";
import { Eyebrow, focus, Icon, Section, Words } from "./StrategyUI";

const related = [
  { label: "Business Intelligence", key: "intelligence", href: "/services/data-modernization/data-visualization" },
  { label: "Big Data Solutions", key: "big-data", href: "/services/data-ai-strategy/ai-strategy" },
  { label: "Microsoft Cloud", key: "cloud", href: "/services/cloud-services/microsoft" },
  { label: "Odoo ERP", key: "erp", href: "/services/erp-implementation/odoo" },
  { label: "Integration Services", key: "integration" },
];

export default function Closing({ displayClass }) {
  return <>
    <Section data-ds-section aria-labelledby="data-contact-heading" className="relative overflow-hidden bg-[#dff3fc]">
      <div data-ds-closing-rings aria-hidden="true" className="pointer-events-none absolute top-1/2 -right-32 size-[480px] -translate-y-1/2 rounded-full border border-sky-300/30 p-12"><div className="h-full w-full rounded-full border border-sky-300/30 p-12"><div className="h-full w-full rounded-full border border-sky-300/30" /></div></div>
      <div className="relative grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
        <div><div data-ds-reveal><Eyebrow>Your next chapter starts here</Eyebrow></div><h2 id="data-contact-heading" aria-label="What could your data make possible?" className={`${displayClass} mt-6 max-w-[800px] text-[clamp(38px,5.5vw,78px)] leading-[1.06] font-medium tracking-[-.055em]`}><Words text="What could your data make possible?" /></h2></div>
        <div data-ds-reveal><p className="max-w-[380px] text-sm leading-[1.9] text-sky-950/75">Bring us your business goals, your existing systems, and the decisions you want to improve. Let’s map the next step together.</p><div className="mt-7 flex flex-wrap items-center gap-5"><Link data-ds-button href="/contact?interest=Data%20Strategy#contact-form" className={`inline-flex min-h-12 items-center gap-6 rounded-lg bg-[#0b293e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 ${focus}`}>Start a conversation<Icon className="size-4" /></Link><Link href="/case-studies" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 ${focus}`}>Explore our work<Icon className="size-4" /></Link></div></div>
      </div>
    </Section>
    <Section data-ds-section aria-labelledby="related-heading" className="bg-[#f8fafb]">
      <div data-ds-reveal className="mb-6 flex flex-wrap items-center justify-between gap-4"><h2 id="related-heading" className={`${displayClass} text-2xl font-medium tracking-[-.035em] sm:text-3xl`}>Keep the connections going.</h2><Link href="/services" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 ${focus}`}>All services<Icon className="size-4" /></Link></div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{related.map(item => <li data-ds-reveal key={item.key}><Link data-ds-service href={item.href || `/services#service-${item.key}`} className={`group flex min-h-20 items-center justify-between gap-5 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-sky-900 transition-colors hover:border-sky-400 hover:bg-sky-50 ${focus}`}><span>{item.label}</span><Icon className="size-4 shrink-0 text-sky-600" /></Link></li>)}</ul>
    </Section>
  </>;
}
