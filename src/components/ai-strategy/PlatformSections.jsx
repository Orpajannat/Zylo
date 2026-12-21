import Image from "next/image";
import Link from "next/link";
import { differentiators, toolGroups } from "./strategyData";
import { focus, Icon, Section, SectionHeading } from "./StrategyUI";
import PartnerStrip from "./PartnerStrip";

export function WhyZylo({ displayClass }) {
  return <Section data-ai-section aria-labelledby="why-zylo-heading" className="bg-[#0b293e] text-white">
    <SectionHeading eyebrow="The people behind the platform" title="Engineering around the bigger picture." text="Architecture, implementation, and operational thinking. Connected around the outcome your business needs." displayClass={displayClass} id="why-zylo-heading" light />
    <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
      <div data-ai-image-card className="relative min-h-[320px] overflow-hidden rounded-[22px] border border-white/15 lg:min-h-[460px]"><Image src="/image/services-page/data-foundation.webp" alt="Connected network infrastructure supporting a data platform" fill sizes="(min-width: 1536px) 520px, (min-width: 1024px) 37vw, 92vw" className="object-cover object-[70%_center]" /><div className="absolute inset-0 bg-linear-to-t from-[#061d30] via-[#061d30]/30 to-transparent" /><div className="absolute right-7 bottom-7 left-7"><p className="text-[9px] font-semibold tracking-[.16em] text-sky-300 uppercase">The Zylo approach</p><p className={`${displayClass} mt-4 max-w-[300px] text-[clamp(28px,3vw,42px)] leading-[1.12] font-medium tracking-[-.04em]`}>Your priorities.<br />A connected foundation.</p></div></div>
      <div className="grid gap-x-7 sm:grid-cols-2">{differentiators.map((item,index) => <article data-ai-feature key={item.title} className="min-w-0 border-t border-white/15 py-6"><div className="mb-5 flex items-center justify-between gap-3"><span className="grid size-10 place-items-center rounded-lg bg-sky-300/10 text-sky-300"><Icon name={item.icon} className="size-5" /></span><span className="text-[9px] font-medium text-slate-500">0{index+1}</span></div><h3 className={`${displayClass} text-xl leading-snug font-medium tracking-[-.03em]`}>{item.title}</h3><p className="mt-3 max-w-[330px] text-[13px] leading-[1.85] text-slate-300">{item.text}</p></article>)}</div>
    </div>
    <div data-ai-reveal className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-7"><p className="text-sm text-slate-300">Your business priorities shape the architecture.</p><Link href="/contact?interest=AI%20Strategy#contact-form" className={`inline-flex min-h-11 items-center gap-3 text-xs font-semibold text-sky-300 hover:text-white ${focus}`}>Find your starting point<Icon className="size-4" /></Link></div>
  </Section>;
}

export function Platforms({ displayClass, paused, onToggleMotion }) {
  const accents = ["bg-sky-50 text-sky-700", "bg-teal-50 text-teal-700", "bg-indigo-50 text-indigo-700", "bg-amber-50 text-amber-700"];
  return <Section data-ai-section aria-labelledby="platforms-heading" className="bg-[#f8fafb]">
    <SectionHeading eyebrow="An ecosystem of possibilities" title="A platform ecosystem, working together." text="Start with the use case and your existing environment. Then choose the platforms that fit." displayClass={displayClass} id="platforms-heading" />
    <div className="space-y-4">{toolGroups.map((group,index) => <article data-ai-card key={group.name} className="grid min-w-0 gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:gap-12">
      <div className="flex min-w-0 items-start gap-4"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accents[index]}`}><Icon name={group.icon} className="size-5" /></span><div className="min-w-0"><p className="mb-2 text-[9px] font-semibold tracking-[.13em] text-slate-400">LAYER 0{index+1}</p><h3 className={`${displayClass} max-w-[330px] text-[clamp(22px,2.4vw,30px)] leading-[1.15] font-medium tracking-[-.035em]`}>{group.name}</h3></div></div>
      <ul className="flex flex-wrap gap-2">{group.tools.map(tool => <li data-ai-tool key={tool} className="rounded-lg border border-slate-200 bg-[#f8fbfd] px-4 py-2.5 text-xs leading-relaxed text-slate-600">{tool}</li>)}</ul>
    </article>)}</div>
    <PartnerStrip displayClass={displayClass} paused={paused} onToggleMotion={onToggleMotion} />
  </Section>;
}
