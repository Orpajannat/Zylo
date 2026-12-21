import { capabilities } from "./cloudData";
import { Icon, Section, SectionHeading } from "./CloudUI";

export default function Capabilities({ displayClass }) {
  return <Section id="cloud-capabilities" tabIndex={-1} aria-labelledby="capabilities-heading" className="scroll-mt-28 bg-white outline-none">
    <SectionHeading eyebrow="The foundations of your cloud environment" title="A connected cloud, from the ground up." text="Bring migration, infrastructure, security, and data into one considered architecture." displayClass={displayClass} id="capabilities-heading" />
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{capabilities.map((item, index) => <article data-ms-card key={item.key} id={`capability-${item.key}`} tabIndex={-1} className="flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className={`flex items-center justify-between px-6 py-5 ${index % 2 ? "bg-[#edf8f6]" : "bg-sky-50"}`}><Icon name={item.icon} className={`size-7 ${index % 2 ? "text-teal-700" : "text-sky-700"}`} /><span className="text-[11px] font-semibold text-slate-400">0{index + 1}</span></div>
      <div className="flex flex-1 flex-col p-6"><p className="min-h-8 text-[10px] leading-relaxed font-semibold tracking-[.1em] text-sky-700 uppercase">{item.label}</p><h3 className={`${displayClass} mt-4 text-2xl leading-[1.15] font-medium tracking-[-.04em]`}>{item.title}</h3><p className="mt-4 pb-6 text-sm leading-[1.85] text-slate-600">{item.text}</p><ul aria-label={`${item.title} focus areas`} className="mt-auto space-y-3 border-t border-slate-100 pt-5">{item.focus.map(topic => <li key={topic} className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-600"><Icon name="check" className="mt-px size-3.5 shrink-0 text-sky-600" />{topic}</li>)}</ul></div>
    </article>)}</div>
  </Section>;
}
