const routes = ["M250 130V165H83V204", "M250 130V204", "M250 130V165H417V204"];

export default function DecisionMap() {
  return <div data-ms-map className="px-3 pt-5 pb-5 sm:px-5" aria-hidden="true">
    <svg viewBox="0 0 500 285" fill="none" className="h-auto w-full">
      {routes.map(d => <g key={d}><path data-ms-map-route data-ms-draw pathLength="1" d={d} stroke="#7dd3fc" strokeWidth="2" /><circle data-ms-map-particle cx="250" cy="130" r="3.5" fill="#0284c7" className="motion-reduce:hidden" /></g>)}
      <rect x="104" y="12" width="292" height="118" rx="14" fill="#0b2a43" />
      <path d="m227 50 12-29h15l20 48h-15l-4-11h-13l-4 11h-15l8-19Z" fill="#38bdf8" transform="translate(0 10)" />
      <text x="250" y="104" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">Microsoft Azure</text>
      <rect x="207" y="151" width="86" height="27" rx="13.5" fill="#f0f9ff" stroke="#bae6fd" /><text x="250" y="168" textAnchor="middle" fill="#0369a1" fontSize="9">One foundation</text>
      {[[83, "Infrastructure", "Compute · Storage", "#e0f2fe", "#0284c7"], [250, "Data & AI", "Insights · Intelligence", "#e5f5ef", "#047857"], [417, "Identity & access", "Security · Governance", "#f0edfa", "#7c5da8"]].map(([x, title, detail, bg, color]) => <g key={title}>
        <rect x={x - 76} y="204" width="152" height="70" rx="10" fill={bg} />
        <circle cx={x} cy="219" r="3" fill={color} /><text x={x} y="239" textAnchor="middle" fill="#0f2e43" fontSize="11" fontWeight="600">{title}</text><text x={x} y="257" textAnchor="middle" fill="#475569" fontSize="8.5">{detail}</text>
      </g>)}
    </svg>
    <p className="mt-4 text-center text-[8px] font-medium tracking-[.12em] text-slate-500 uppercase">Illustrative architecture · Built to work together</p>
  </div>;
}
