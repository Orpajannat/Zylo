import { capabilities } from "./strategyData";
import { Icon, Section, SectionHeading } from "./StrategyUI";

function Architecture({ type }) {
  const boxes = type === "compute" ? [[65,35],[135,35],[205,35],[65,100],[135,100],[205,100]] : type === "lakes" ? [[55,50],[115,50],[175,50],[235,50]] : [[45,75],[125,75],[205,75],[285,75]];
  return <svg viewBox="0 0 330 150" fill="none" className="h-auto w-full" aria-hidden="true">
    <path d="M20 130h290M20 20h290" stroke="#e0f2fe" strokeDasharray="2 6" />
    {type === "compute" ? <><path data-ai-draw pathLength="1" d="M30 75h25m40-25h35m-35 65h35m35-65h35m-35 65h35m40-40h45" stroke="#38bdf8" /><path d="M85 55v40m70-40v40m70-40v40" stroke="#bae6fd" /></> : type === "lakes" ? <path data-ai-draw pathLength="1" d="M75 80v30h190V80M135 80v30m60-30v30m-30 0v20" stroke="#38bdf8" strokeWidth="1.5" /> : <path data-ai-draw pathLength="1" d="M45 75h240" stroke="#38bdf8" strokeWidth="1.5" />}
    {boxes.map(([x,y], index) => <g data-ai-node key={x+":"+y}><rect x={x-20} y={y-18} width="40" height="36" rx={type === "lakes" ? 8 : 12} fill={index === boxes.length-1 ? "#e0f2fe" : "white"} stroke="#7dd3fc" /><path d={`M${x-9} ${y-5}h18m-18 6h18m-18 6h10`} stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" /></g>)}
    {type === "cloud" && <path data-ai-draw pathLength="1" d="M260 57c-12-22 15-40 30-24 17-4 28 22 9 28h-12" stroke="#0ea5e9" strokeWidth="1.5" />}
  </svg>;
}

const backgrounds = ["bg-[#edf6fc]", "bg-[#eef8f4]", "bg-[#f8fafc]", "bg-[#f7f6f1]"];

export default function Capabilities({ displayClass }) {
  return <Section data-ai-section id="ai-capabilities" tabIndex={-1} aria-labelledby="capabilities-heading" className="scroll-mt-28 bg-white outline-none">
    <SectionHeading eyebrow="The building blocks of readiness" title="Connect the data. Expand what’s possible." text="A practical platform foundation for the workloads, analytics, and AI use cases you want to enable." displayClass={displayClass} id="capabilities-heading" />
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">{capabilities.map((item,index) => <article data-ai-card key={item.key} id={`capability-${item.key}`} tabIndex={-1} className={`flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[22px] border border-slate-200/80 p-6 sm:p-8 ${backgrounds[index]} ${index === 0 || index === 3 ? "xl:col-span-7" : "xl:col-span-5"}`}>
      <div className="mb-7 flex items-center justify-between gap-4"><span className="grid size-11 place-items-center rounded-xl border border-white bg-white/80 text-sky-700"><Icon name={item.icon} className="size-5" /></span><span className="text-[11px] font-semibold tracking-[.12em] text-slate-400">0{index+1}</span></div>
      <p className="text-[9px] font-semibold tracking-[.13em] text-sky-700 uppercase">{item.label}</p><h3 className={`${displayClass} mt-3 text-[clamp(27px,3vw,40px)] leading-[1.1] font-medium tracking-[-.045em]`}>{item.title}</h3><p className="mt-4 max-w-[510px] text-sm leading-[1.85] text-slate-600">{item.text}</p>
      <div className="mt-7 flex flex-1 items-end"><div className="w-full rounded-2xl border border-white bg-white/75 px-5 py-3 sm:px-8"><div className="mx-auto max-w-[330px]"><Architecture type={item.key} /></div></div></div>
      <ul aria-label={`${item.title} focus areas`} className="mt-5 flex flex-wrap gap-2">{item.technologies.map(technology => <li data-ai-tool key={technology} className="rounded-md border border-slate-200/70 bg-white/75 px-3 py-1.5 text-[10px] leading-relaxed text-slate-600">{technology}</li>)}</ul>
    </article>)}</div>
  </Section>;
}
