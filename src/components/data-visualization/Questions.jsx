import Link from "next/link";
import { challenges, faqs } from "./visualizationData";
import { focus, Icon, Section, SectionHeading } from "./VisualUI";

function Accordion({ items, name }) {
  return <div className="divide-y divide-sky-200/75 border-y border-sky-200/75">{items.map((item, index) => <details data-dv-accordion data-dv-reveal key={item.question} name={name} className="group py-1" open={index === 0 && name === "visual-challenges"}><summary className={`flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 rounded-sm py-5 text-sm leading-relaxed font-medium text-sky-900 marker:content-none [&::-webkit-details-marker]:hidden sm:text-base ${focus}`}><span className="min-w-0">{item.question}</span><span className="relative grid size-8 shrink-0 place-items-center rounded-full border border-sky-200 bg-white/80 text-sky-600 transition-colors group-open:border-sky-500 group-open:bg-sky-500 group-open:text-white"><span className="h-px w-3 bg-current" /><span className="absolute h-3 w-px bg-current transition-transform group-open:rotate-90 motion-reduce:transition-none" /></span></summary><div className="max-w-[760px] pr-3 pb-6 text-sm leading-[1.9] text-sky-950/75 sm:pr-12">{item.answer}</div></details>)}</div>;
}

export function Challenges({ displayClass }) {
  return <Section data-dv-section aria-labelledby="challenges-heading" className="border-b border-slate-200 bg-[#f2f6f8]"><SectionHeading eyebrow="Turn friction into a starting point" title="Clear the path to better reporting." text="Begin with what is getting in the way, then shape an approach around it." displayClass={displayClass} id="challenges-heading" /><div className="rounded-2xl border border-slate-200 bg-white px-5 sm:px-8 [&>div]:border-y-0"><Accordion items={challenges} name="visual-challenges" /></div></Section>;
}

export function FAQ({ displayClass }) {
  return <Section data-dv-section aria-labelledby="faq-heading"><div className="grid items-start gap-9 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div className="lg:sticky lg:top-32"><SectionHeading eyebrow="Before we get started" title="A little clarity before we begin." displayClass={displayClass} id="faq-heading" /><p data-dv-reveal className="max-w-[320px] text-sm leading-[1.9] text-sky-950/75">Have a question about the reporting your team needs?</p><Link data-dv-reveal href="/contact?interest=Data%20Visualization#contact-form" className={`mt-4 inline-flex min-h-12 items-center gap-5 text-sm font-semibold text-sky-700 ${focus}`}>Talk with our team<Icon className="size-4" /></Link></div><Accordion items={faqs} name="visual-faq" /></div></Section>;
}
