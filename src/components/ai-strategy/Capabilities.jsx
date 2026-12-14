import { capabilities } from "./strategyData";
import { container, Icon, SectionHeading, sectionSpace } from "./StrategyUI";

function Architecture({ type }) {
  const boxes = type === "compute" ? [[65,35],[135,35],[205,35],[65,100],[135,100],[205,100]] : type === "lakes" ? [[55,50],[115,50],[175,50],[235,50]] : [[45,75],[125,75],[205,75],[285,75]];
  return <svg viewBox="0 0 330 150" fill="none" className="h-auto w-full" aria-hidden="true">
    <path d="M20 130h290M20 20h290" stroke="#e0f2fe" strokeDasharray="2 6" />
    {type === "compute" ? <><path data-ai-draw pathLength="1" d="M30 75h25m40-25h35m-35 65h35m35-65h35m-35 65h35m40-40h45" stroke="#38bdf8" /><path d="M85 55v40m70-40v40m70-40v40" stroke="#bae6fd" /></> : type === "lakes" ? <path data-ai-draw pathLength="1" d="M75 80v30h190V80M135 80v30m60-30v30m-30 0v20" stroke="#38bdf8" strokeWidth="1.5" /> : <path data-ai-draw pathLength="1" d="M45 75h240" stroke="#38bdf8" strokeWidth="1.5" />}
    {boxes.map(([x,y], index) => <g key={x+":"+y}><rect x={x-20} y={y-18} width="40" height="36" rx={type === "lakes" ? 8 : 12} fill={index === boxes.length-1 ? "#e0f2fe" : "white"} stroke="#7dd3fc" /><path d={`M${x-9} ${y-5}h18m-18 6h18m-18 6h10`} stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" /></g>)}
    {type === "cloud" && <path data-ai-draw pathLength="1" d="M260 57c-12-22 15-40 30-24 17-4 28 22 9 28h-12" stroke="#0ea5e9" strokeWidth="1.5" />}
  </svg>;
}

export default function Capabilities({ displayClass }) {
  return <section data-ai-section id="ai-capabilities" tabIndex={-1} aria-labelledby="capabilities-heading" className={`${container} ${sectionSpace} scroll-mt-28 outline-none`}>
    <SectionHeading eyebrow="The building blocks of readiness" title="Connect the data. Expand what’s possible." text="A practical platform foundation for the workloads, analytics, and AI use cases you want to enable." displayClass={displayClass} id="capabilities-heading" />
    <div className="grid gap-5 md:grid-cols-2 sm:gap-6">{capabilities.map(item => <article data-ai-card key={item.key} id={`capability-${item.key}`} tabIndex={-1} className="scroll-mt-28 relative flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-white/95 bg-white/85 p-6 shadow-[0_18px_55px_-35px_#07598555] backdrop-blur-md sm:p-8"><div className="flex items-center justify-between gap-4"><p className="text-[10px] leading-relaxed font-semibold tracking-[.1em] text-sky-700 uppercase">{item.label}</p><Icon name={item.icon} className="size-5 shrink-0 text-sky-500" /></div><div className="mx-auto my-5 w-full max-w-[330px]"><Architecture type={item.key} /></div><h3 className={`${displayClass} text-[clamp(26px,2.8vw,38px)] leading-[1.1] font-medium tracking-[-.04em]`}>{item.title}</h3><p className="mt-4 max-w-[520px] text-sm leading-[1.85] text-sky-950/75">{item.text}</p><ul aria-label={`${item.title} focus areas`} className="mt-6 flex flex-wrap gap-2">{item.technologies.map(technology => <li key={technology} className="max-w-full rounded-full border border-sky-100 bg-sky-50/80 px-3 py-1.5 text-[10px] leading-relaxed text-sky-700">{technology}</li>)}</ul></article>)}</div>
  </section>;
}
