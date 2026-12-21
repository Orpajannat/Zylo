import { differentiators, pillars } from "./cloudData";
import { Icon, Section, SectionHeading } from "./CloudUI";

export function WhyZylo({ displayClass }) {
  return <Section data-ms-dark aria-labelledby="why-zylo-heading" className="bg-[#0b293e] text-white">
    <SectionHeading light eyebrow="The thinking behind the environment" title="Engineering for the bigger picture." displayClass={displayClass} id="why-zylo-heading" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{differentiators.map(item => <article data-ms-card key={item.title} className="flex min-w-0 gap-4 rounded-xl border border-white/15 bg-white/5 p-6 sm:p-7"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-sky-400/10 text-sky-300"><Icon name={item.icon} className="size-5" /></span><div><h3 className={`${displayClass} text-xl leading-snug font-medium tracking-[-.03em]`}>{item.title}</h3><p className="mt-3 max-w-[330px] text-sm leading-[1.8] text-slate-300">{item.text}</p></div></article>)}</div>
  </Section>;
}

export function Platforms({ displayClass }) {
  const accents = ["border-t-sky-500", "border-t-teal-500", "border-t-violet-400"];
  return <Section aria-labelledby="platforms-heading" className="bg-white">
    <SectionHeading eyebrow="Three connected service pillars" title="One environment. A connected approach." text="Infrastructure, information, and security work best when the architecture considers them together." displayClass={displayClass} id="platforms-heading" />
    <div className="grid gap-5 lg:grid-cols-3">{pillars.map((pillar, index) => <article data-ms-card key={pillar.key} id={`pillar-${pillar.key}`} tabIndex={-1} className={`flex min-w-0 scroll-mt-28 flex-col rounded-xl border border-t-[3px] border-slate-200 bg-[#f8fafc] p-6 sm:p-8 ${accents[index]}`}>
      <div className="flex items-center justify-between gap-4"><Icon name={pillar.icon} className="size-7 text-sky-700" /><span className="text-xs font-medium text-slate-400">0{index + 1}</span></div><h3 className={`${displayClass} mt-7 text-2xl leading-tight font-medium tracking-[-.035em]`}>{pillar.title}</h3><p className="mt-4 pb-6 text-sm leading-[1.85] text-slate-600">{pillar.text}</p><ul className="mt-auto divide-y divide-slate-200">{pillar.items.map(item => <li key={item} className="flex items-start gap-3 py-3 text-sm leading-relaxed text-slate-600"><Icon name="check" className="mt-1 size-3.5 shrink-0 text-sky-600" />{item}</li>)}</ul>
    </article>)}</div>
  </Section>;
}
