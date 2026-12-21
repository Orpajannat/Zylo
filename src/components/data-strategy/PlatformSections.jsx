import Image from "next/image";
import PartnerStrip from "./PartnerStrip";
import { differentiators, toolGroups } from "./strategyData";
import { Icon, Section, SectionHeading } from "./StrategyUI";

export function WhyZylo({ displayClass }) {
  return <Section data-ds-section aria-labelledby="why-zylo-heading" className="bg-[#f8f8f5]">
    <SectionHeading eyebrow="The people behind the platform" title="Technology with a business perspective." displayClass={displayClass} id="why-zylo-heading" />
    <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
      <div data-ds-reveal data-ds-image-card className="relative min-h-72 overflow-hidden rounded-2xl bg-sky-950"><Image src="/image/services-page/data-foundation.webp" alt="Connected data infrastructure supporting a business analytics foundation" fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" /><div className="absolute inset-0 bg-linear-to-t from-[#071e32] via-[#071e32]/20 to-transparent" /><div className="absolute right-7 bottom-7 left-7"><span className="text-[10px] font-semibold tracking-[.16em] text-sky-300 uppercase">The Zylo approach</span><p className={`${displayClass} mt-3 max-w-64 text-3xl leading-tight tracking-[-.04em] text-white`}>A stronger foundation.<br />A clearer way forward.</p></div></div>
      <div className="grid gap-x-8 sm:grid-cols-2">{differentiators.map(item => <article data-ds-reveal data-ds-feature key={item.title} className="min-w-0 border-t border-slate-200 py-6"><Icon name={item.icon} className="mb-4 size-6 text-sky-600" /><h3 className={`${displayClass} text-xl leading-snug font-medium tracking-[-.03em]`}>{item.title}</h3><p className="mt-3 max-w-[330px] text-sm leading-[1.8] text-sky-950/75">{item.text}</p></article>)}</div>
    </div>
  </Section>;
}

export function Platforms({ displayClass, paused, onToggleMotion }) {
  return <Section data-ds-section aria-labelledby="platforms-heading">
    <SectionHeading eyebrow="An ecosystem of possibilities" title="The right tools. A connected approach." text="Start with the use case and your existing environment. Then choose the platforms that fit." displayClass={displayClass} id="platforms-heading" />
    <div className="grid gap-5 lg:grid-cols-3">{toolGroups.map((group, index) => <article data-ds-card key={group.name} className={`min-w-0 rounded-2xl border border-slate-200 p-6 sm:p-8 ${index === 1 ? "bg-[#edf6fb]" : "bg-[#fafcfd]"}`}><Icon name={["bars", "layers", "route"][index]} className="size-7 text-sky-600" /><h3 className={`${displayClass} mt-6 max-w-[300px] text-2xl leading-tight font-medium tracking-[-.035em]`}>{group.name}</h3><ul className="mt-6 divide-y divide-sky-200/60">{group.tools.map(tool => <li key={tool} className="flex items-center gap-3 py-3 text-sm text-sky-800"><span className="size-1 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />{tool}</li>)}</ul></article>)}</div>
    <PartnerStrip displayClass={displayClass} paused={paused} onToggleMotion={onToggleMotion} />
  </Section>;
}
