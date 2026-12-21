import Image from "next/image";
import Link from "next/link";
import { differentiators, technicalPartners, toolGroups } from "./visualizationData";
import { focus, Icon, Section, SectionHeading } from "./VisualUI";

export function WhyZylo({ displayClass }) {
  return <Section data-dv-section aria-labelledby="why-zylo-heading" className="scroll-mt-28 bg-[#f8f8f5]">
    <SectionHeading eyebrow="The thinking behind the view" title="Designed for the decisions that matter." displayClass={displayClass} id="why-zylo-heading" />
    <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
      <figure data-dv-reveal className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-4 bg-[#0b293e] px-6 py-5"><span className="text-[10px] font-semibold tracking-[.13em] text-white uppercase">Reporting in practice</span><Icon name="bars" className="size-5 shrink-0 text-sky-300" /></div>
        <div className="p-3 sm:p-4"><Image src="/image/case-studies/sales-dashboard.webp" alt="Sales reporting dashboard with product, regional, and monthly performance views" width={1024} height={592} sizes="(min-width: 1024px) 40vw, 90vw" className="h-auto w-full rounded-lg" /></div>
        <figcaption className="border-t border-slate-100 p-6"><p className={`${displayClass} text-2xl leading-tight font-medium tracking-[-.035em]`}>From separate numbers to a shared view.</p><p className="mt-3 text-xs leading-relaxed text-slate-600">Sales reporting example from our portfolio.</p><Link href="/case-studies" className={`mt-4 inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-700 hover:text-sky-600 ${focus}`}>Explore our reporting work<Icon className="size-4" /></Link></figcaption>
      </figure>
      <div className="grid gap-x-8 sm:grid-cols-2">{differentiators.map(item => <article data-dv-reveal data-dv-feature key={item.title} className="min-w-0 border-t border-slate-200 py-6"><Icon name={item.icon} className="mb-4 size-6 text-sky-600" /><h3 className={`${displayClass} text-xl leading-snug font-medium tracking-[-.03em]`}>{item.title}</h3><p className="mt-3 text-sm leading-[1.8] text-sky-950/75">{item.text}</p></article>)}</div>
    </div>
  </Section>;
}

export function Platforms({ displayClass }) {
  return <Section data-dv-section id="reporting-platforms" tabIndex={-1} aria-labelledby="platforms-heading" className="scroll-mt-28 border-y border-teal-100/70 bg-[#edf8f6] outline-none">
    <SectionHeading eyebrow="The connected reporting ecosystem" title="More than a dashboard. A complete view." text="Connect reporting, business systems, advanced analysis, and operational signals around a shared experience." displayClass={displayClass} id="platforms-heading" />
    <div className="grid gap-5 lg:grid-cols-3">{toolGroups.map(group => <article data-dv-card key={group.name} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid"><span className="grid size-11 place-items-center rounded-lg bg-sky-50"><Icon name={group.icon} className="size-6 text-sky-600" /></span><h3 className={`${displayClass} mt-6 text-2xl leading-tight font-medium tracking-[-.035em] lg:mt-0`}>{group.name}</h3><p className="mt-3 text-sm leading-[1.85] text-sky-950/75 lg:mt-0">{group.description}</p><ul className="mt-6 divide-y divide-slate-100 lg:mt-0">{group.tools.map(tool => <li key={tool} className="flex items-center gap-3 py-3 text-sm leading-relaxed text-sky-800"><span className="size-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />{tool}</li>)}</ul></article>)}</div>
    <div className="mt-12 border-t border-teal-200/60 pt-7 sm:mt-16"><div data-dv-reveal className="mb-7 flex flex-wrap items-center justify-between gap-4"><h3 className="text-[10px] font-semibold tracking-[.15em] text-sky-700 uppercase">Our technical partners</h3><Link href="/our-partners" className={`inline-flex min-h-11 items-center gap-3 text-xs font-medium text-sky-800 hover:text-sky-600 ${focus}`}>Meet the ecosystem<Icon className="size-4" /></Link></div><ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">{technicalPartners.map(partner => <li data-dv-reveal data-dv-partner key={partner.name} className="flex min-h-20 min-w-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-3 sm:p-4"><Image src={partner.image} alt={partner.name} width={120} height={48} className="h-8 w-full object-contain" /></li>)}</ul></div>
  </Section>;
}