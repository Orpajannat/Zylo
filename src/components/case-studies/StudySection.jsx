import Image from "next/image";
import { Arrow, containerClass, Eyebrow, Words } from "./CaseStudiesUI";

export default function StudySection({ study, index, displayClass }) {
  return (
    <section data-cs-study data-cs-motion-owner id={`case-${study.key}`} tabIndex={-1} aria-labelledby={`case-${study.key}-heading`} className="relative scroll-mt-28 py-12 outline-none sm:py-16 lg:py-24">
      <div className={containerClass}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-24">
          <div className={`min-w-0 ${index % 2 ? "lg:order-2" : ""}`}>
            <div data-cs-copy><Eyebrow>{study.category}</Eyebrow></div>
            <h2 id={`case-${study.key}-heading`} aria-label={study.title} className={`${displayClass} mt-5 max-w-[570px] text-[clamp(32px,3.6vw,56px)] leading-[1.04] font-medium tracking-[-.05em]`}><Words text={study.title} /></h2>
            <p data-cs-copy className="mt-4 text-[11px] leading-relaxed font-semibold text-sky-700">{study.name}</p>
            <p data-cs-copy className="mt-5 max-w-[540px] text-sm leading-[1.85] text-sky-950/75">{study.challenge}</p>
            <p data-cs-copy className="mt-3 max-w-[540px] text-sm leading-[1.85] text-sky-950/75">{study.solution}</p>
            <div data-cs-copy className="mt-6 border-l-2 border-sky-400 pl-4 sm:mt-7 sm:pl-5">
              <p className="mb-3 text-[9px] font-semibold tracking-[.16em] text-sky-700 uppercase">What changed</p>
              <ul className="space-y-2.5">{study.outcomes.map((outcome) => <li key={outcome} className="flex items-start gap-2.5 text-xs leading-[1.7] text-sky-950/85 sm:text-[13px]"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 size-4 shrink-0 text-sky-600" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>{outcome}</li>)}</ul>
            </div>
            <a data-cs-copy href={study.href} target="_blank" rel="noopener noreferrer" aria-label={`Read the full ${study.name} case study (opens in a new tab)`} className="group mt-6 inline-flex min-h-12 max-w-full items-center gap-5 rounded-full border border-sky-300 bg-white/60 px-5 py-3 text-xs font-semibold text-sky-800 backdrop-blur-sm transition-colors hover:border-sky-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none">Read the full case study<Arrow className="size-4 shrink-0 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" /></a>
          </div>

          <div data-cs-visual className={`relative min-w-0 ${index % 2 ? "lg:order-1" : ""}`}>
            <div data-cs-tilt className="relative">
              <div data-cs-dashboard-float>
                <a href={study.href} target="_blank" rel="noopener noreferrer" aria-label={`View the published ${study.name} case study (opens in a new tab)`} className="group relative block overflow-hidden rounded-[22px] border border-white/90 bg-white/65 p-2 shadow-[0_25px_75px_-35px_rgba(3,105,161,0.35)] backdrop-blur-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-sky-500 sm:rounded-[28px] sm:p-3">
                  <div className="flex items-center justify-between gap-3 px-3 pt-2 pb-4"><span className="flex items-center gap-1.5" aria-hidden="true"><span className="size-1.5 rounded-full bg-sky-400" /><span className="size-1.5 rounded-full bg-sky-200" /><span className="size-1.5 rounded-full bg-sky-100" /></span><span className="text-[8px] font-semibold tracking-[.15em] text-sky-700 uppercase">{study.label} intelligence</span><span className="text-sky-500" aria-hidden="true">↗</span></div>
                  <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl"><Image src={study.image} alt={`Published Zylo ${study.label.toLowerCase()} dashboard preview`} width={study.width} height={study.height} sizes="(min-width: 1600px) 650px, (min-width: 1024px) 46vw, 92vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none" /></div>
                  <div className="flex items-center justify-between gap-3 px-3 pt-4 pb-2"><span className="text-[10px] font-medium text-sky-800/65">Published project preview</span><Arrow className="size-3.5 text-sky-600" /></div>
                </a>
              </div>
              <div data-cs-signal className="relative z-10 -mt-3 ml-auto w-[min(88%,310px)] rounded-2xl border border-white/90 bg-white/90 px-5 py-4 shadow-[0_14px_45px_-28px_rgba(3,105,161,0.3)] backdrop-blur-md sm:-mt-5 sm:mr-5 sm:px-6 sm:py-5">
                <p className="flex items-center gap-2 text-[8px] font-semibold tracking-[.13em] text-sky-700 uppercase"><span data-cs-pulse className="size-1.5 rounded-full bg-sky-500" />{study.signalNote}</p>
                <p className={`${displayClass} mt-2 text-[clamp(28px,3vw,43px)] leading-none font-medium tracking-[-.05em] text-sky-600`}>{study.signal}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-950/75">{study.signalLabel}</p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 pl-2 text-[9px] font-medium text-sky-800/75">{study.tools.map((tool) => <li key={tool} className="flex items-center gap-2"><span className="size-1 rounded-full bg-sky-400" aria-hidden="true" />{tool}</li>)}</ul>
          </div>
        </div>
        <div className="mt-12 h-px overflow-hidden bg-sky-200/60 sm:mt-16 lg:mt-24" aria-hidden="true"><div data-cs-rule className="h-full origin-left bg-sky-500" /></div>
      </div>
    </section>
  );
}
