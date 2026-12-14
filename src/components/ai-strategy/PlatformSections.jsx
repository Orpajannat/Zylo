import Image from "next/image";
import Link from "next/link";
import { differentiators, technicalPartners, toolGroups } from "./strategyData";
import { container, focus, Icon, SectionHeading, sectionSpace } from "./StrategyUI";

export function WhyZylo({ displayClass }) {
  return <section data-ai-section aria-labelledby="why-zylo-heading" className={`${container} ${sectionSpace}`}>
    <SectionHeading eyebrow="The people behind the platform" title="Engineering around the bigger picture." displayClass={displayClass} id="why-zylo-heading" />
    <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14">{differentiators.map(item => <article data-ai-reveal key={item.title} className="flex min-w-0 gap-4 border-t border-sky-200/90 py-7"><Icon name={item.icon} className="mt-1 size-6 shrink-0 text-sky-500" /><div><h3 className={`${displayClass} text-xl leading-snug font-medium tracking-[-.03em]`}>{item.title}</h3><p className="mt-3 max-w-[330px] text-sm leading-[1.8] text-sky-950/75">{item.text}</p></div></article>)}</div>
  </section>;
}

export function Platforms({ displayClass }) {
  return <section data-ai-section aria-labelledby="platforms-heading" className={`${container} ${sectionSpace}`}>
    <SectionHeading eyebrow="An ecosystem of possibilities" title="A platform ecosystem, working together." text="Start with the use case and your existing environment. Then choose the platforms that fit." displayClass={displayClass} id="platforms-heading" />
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{toolGroups.map((group) => <article data-ai-card key={group.name} className="min-w-0 md:row-span-3 md:grid md:grid-rows-subgrid rounded-[26px] border border-white/95 bg-white/85 p-6 backdrop-blur-md sm:p-8"><Icon name={group.icon} className="size-7 text-sky-500" /><h3 className={`${displayClass} mt-6 md:mt-0 max-w-[300px] text-2xl leading-tight font-medium tracking-[-.035em]`}>{group.name}</h3><ul className="mt-6 md:mt-0 divide-y divide-sky-100">{group.tools.map(tool => <li key={tool} className="flex items-center gap-3 py-3 text-sm text-sky-800"><span className="size-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />{tool}</li>)}</ul></article>)}</div>
    <div className="mt-12 border-y border-sky-200/80 py-7 sm:mt-16"><div data-ai-reveal className="mb-7 flex flex-wrap items-center justify-between gap-4"><h3 className="text-[10px] font-semibold tracking-[.15em] text-sky-700 uppercase">Our technical partners</h3><Link href="/our-partners" className={`inline-flex min-h-11 items-center gap-3 text-xs font-medium text-sky-800 ${focus}`}>Meet the ecosystem<Icon className="size-4" /></Link></div><ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">{technicalPartners.map(partner => <li data-ai-reveal key={partner.name} className="flex min-h-20 min-w-0 items-center justify-center rounded-xl border border-sky-100/70 bg-white/80 p-3 sm:p-4"><Image src={partner.image} alt={partner.name} width={120} height={48} className="h-8 w-full object-contain" /></li>)}</ul></div>
  </section>;
}
