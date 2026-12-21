import Link from "next/link";
import { Eyebrow, focus, Icon, Section, Words } from "./OdooUI";
const related = [
  { label: "Data Strategy", href: "/services/data-ai-strategy/data-strategy" },
  { label: "AI Strategy", href: "/services/data-ai-strategy/ai-strategy" },
  { label: "Data Visualization", href: "/services/data-modernization/data-visualization" },
  { label: "Microsoft Cloud", href: "/services/cloud-services/microsoft" },
  { label: "Integration Services", href: "/services#service-integration" },
];

export default function Closing({ displayClass }) {
  return <>
    <Section data-od-section aria-labelledby="odoo-contact-heading" className="relative isolate overflow-hidden bg-[#f2ebf1]">
      <div data-od-closing-rings aria-hidden="true" className="pointer-events-none absolute -top-32 -right-28 -z-10 size-[600px] rounded-full border border-[#c7adc0]/40 p-16"><div className="h-full w-full rounded-full border border-sky-300/30 p-16"><div className="h-full w-full rounded-full border border-sky-300/30" /></div></div>
      <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_.85fr] lg:gap-16"><div><div data-od-reveal><Eyebrow>Connect the next part of your business</Eyebrow></div><h2 id="odoo-contact-heading" aria-label="Let’s map your next way of working." className={`${displayClass} mt-6 max-w-[800px] text-[clamp(38px,5.3vw,76px)] leading-[1.07] font-medium tracking-[-.055em]`}><Words text="Let’s map your next way of working." /></h2></div>
        <div data-od-contact-card className="rounded-[22px] border border-white bg-white/95 p-6 shadow-[0_20px_50px_-40px_#07598570] sm:p-8"><span className="grid size-12 place-items-center rounded-xl bg-sky-50 text-sky-700"><Icon name="route" className="size-6" /></span><p className="mt-5 max-w-[380px] text-sm leading-[1.9] text-slate-600">Bring your processes, current systems, and implementation priorities. We can start with the connections that matter most.</p><Link data-od-button href="/contact?interest=Odoo%20ERP#contact-form" className={`mt-6 inline-flex min-h-12 items-center gap-5 rounded-lg bg-[#0b293e] px-5 py-3 text-sm font-semibold text-white hover:bg-sky-900 ${focus}`}>Start a conversation<Icon className="size-4 shrink-0" /></Link><Link href="/case-studies" className={`mt-3 flex min-h-11 w-fit items-center gap-3 text-xs font-semibold text-sky-800 ${focus}`}>Explore our work<Icon className="size-4" /></Link></div>
      </div>
    </Section>
    <Section data-od-section aria-labelledby="related-heading" className="bg-[#f8fafb]"><div data-od-reveal className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 id="related-heading" className={`${displayClass} text-2xl font-medium tracking-[-.035em] sm:text-3xl`}>Keep your business connected.</h2><Link href="/services" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-800 ${focus}`}>All services<Icon className="size-4" /></Link></div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{related.map((item,index) => <li key={item.href}><Link data-od-service href={item.href} className={`flex min-h-32 flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 text-sm font-medium text-slate-800 hover:border-sky-400 hover:bg-sky-50 ${focus}`}><span aria-hidden="true" className="flex w-full items-center justify-between gap-3 text-[9px] font-semibold text-slate-400">0{index+1}<Icon className="size-4 text-sky-700" /></span><span>{item.label}</span></Link></li>)}</ul>
    </Section>
  </>;
}
