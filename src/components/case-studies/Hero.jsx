import Link from "next/link";
import { Arrow, containerClass, Eyebrow, Words } from "./CaseStudiesUI";

const nodes = [
  { label: "Finance", x: 125, y: 94 },
  { label: "Sales", x: 382, y: 115 },
  { label: "Operations", x: 110, y: 333 },
  { label: "Customers", x: 382, y: 336 },
];

export default function Hero({ displayClass, paused, onToggleMotion, onJump }) {
  return (
    <section data-cs-hero data-cs-motion-owner aria-labelledby="case-studies-heading" className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className={containerClass}>
        <div data-cs-reveal className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-sky-800/65"><Link href="/about" className="rounded-sm py-2 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-sky-500">About Zylo</Link><span aria-hidden="true">/</span><span aria-current="page">Case Studies</span></nav>
          <button type="button" data-cs-motion-toggle aria-pressed={paused} onClick={onToggleMotion} className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-sky-200/80 bg-white/60 px-4 text-[11px] font-medium text-sky-800 backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:hidden">
            <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true">{paused ? <path d="m5 3 8 5-8 5V3Z" /> : <path d="M4 3h3v10H4V3Zm5 0h3v10H9V3Z" />}</svg>
            {paused ? "Resume motion" : "Pause motion"}
          </button>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
          <div className="relative z-10 min-w-0">
            <div data-cs-reveal><Eyebrow>Case Studies</Eyebrow></div>
            <h1 id="case-studies-heading" aria-label="Real problems. Real results." className={`${displayClass} mt-6 text-[clamp(42px,7.5vw,116px)] leading-[.94] font-medium tracking-[-.065em]`}>
              <span className="block"><Words text="Real problems." /></span><span className="block text-sky-500"><Words text="Real results." /></span>
            </h1>
            <p data-cs-reveal className="mt-6 max-w-[490px] text-sm leading-[1.9] text-sky-950/70 sm:mt-8 sm:text-base">Connected data. Clearer decisions. Explore how Zylo helps teams turn complex business challenges into practical, measurable progress.</p>
            <div data-cs-reveal className="mt-8 flex flex-wrap items-center gap-5">
              <a href="#selected-work" onClick={(event) => onJump(event, "selected-work")} className="group flex min-h-12 items-center justify-center gap-6 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-16px_#0284c7] transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 motion-reduce:transition-none">Explore the work<Arrow className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></a>
              <span className="text-[11px] font-medium text-sky-800/65">Five perspectives. One connected approach.</span>
            </div>
          </div>

          <div data-cs-hero-art className="relative mx-auto w-full max-w-[490px]" aria-hidden="true">
            <svg viewBox="0 0 500 440" fill="none" className="h-auto w-full overflow-visible">
              <g data-cs-orbit><ellipse cx="250" cy="220" rx="201" ry="176" stroke="#7dd3fc" strokeDasharray="2 12" /><circle cx="250" cy="44" r="4" fill="#38bdf8" /></g>
              <ellipse cx="250" cy="220" rx="147" ry="125" stroke="#bae6fd" />
              {nodes.map((node) => <path key={node.label} data-cs-hero-wire d={`M250 220Q${node.x} 220 ${node.x} ${node.y}`} pathLength="1" stroke="#38bdf8" strokeWidth="1.3" />)}
              <g data-cs-float><circle cx="250" cy="220" r="68" fill="white" fillOpacity=".8" stroke="#7dd3fc" /><circle cx="250" cy="220" r="52" fill="#e0f2fe" /><text x="250" y="218" fill="#075985" textAnchor="middle" fontSize="24" fontWeight="600" letterSpacing="-1">ZYLO</text><text x="250" y="239" fill="#0284c7" textAnchor="middle" fontSize="8" letterSpacing="2.5">CONNECTED DATA</text></g>
              {nodes.map((node) => <g key={node.label} data-cs-float><rect x={node.x - 61} y={node.y - 23} width="122" height="46" rx="15" fill="white" fillOpacity=".9" stroke="#bae6fd" /><circle cx={node.x - 39} cy={node.y} r="3" fill="#0ea5e9" /><text x={node.x + 7} y={node.y + 4} fill="#075985" textAnchor="middle" fontSize="12" fontWeight="500">{node.label}</text></g>)}
            </svg>
            <p className="-mt-3 text-center text-[9px] font-medium tracking-[.18em] text-sky-700 uppercase">From scattered information to shared intelligence</p>
          </div>
        </div>

        <div data-cs-reveal className="mt-12 grid gap-4 border-y border-sky-200/70 py-5 sm:mt-16 sm:grid-cols-[1fr_auto] sm:items-center lg:mt-20">
          <p className="text-[11px] leading-relaxed text-sky-800/70">Business intelligence across finance, sales, operations, and customer experience.</p>
          <Link href="/contact#contact-form" className="group inline-flex min-h-11 w-fit items-center gap-3 rounded-sm text-xs font-semibold text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">Discuss your challenge<Arrow className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
        </div>
      </div>
    </section>
  );
}
