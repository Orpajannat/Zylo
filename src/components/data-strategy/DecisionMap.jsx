const routes = [
  "M70 115C140 115 125 200 205 200",
  "M70 200H205",
  "M70 285C140 285 125 200 205 200",
  "M290 200C345 200 330 120 400 120",
  "M290 200C345 200 330 280 400 280",
];

export default function DecisionMap({ compact = false }) {
  return <div data-ds-map className={`relative mx-auto w-full ${compact ? "max-w-[430px]" : "max-w-[560px]"}`} aria-hidden="true">
    <svg viewBox="0 0 500 400" fill="none" className="h-auto w-full overflow-visible">
      <circle data-ds-map-orbit cx="250" cy="200" r="170" stroke="#7dd3fc" strokeDasharray="1 13" />
      {routes.map((d, index) => <g key={d}><path data-ds-map-route data-ds-draw pathLength="1" d={d} stroke="#7dd3fc" strokeWidth="1.4" /><circle data-ds-map-particle data-route={index} r="3" fill="#0ea5e9" /></g>)}
      {[115, 200, 285].map((y, index) => <g key={y} data-ds-float><rect x="15" y={y - 25} width="110" height="50" rx="16" fill="white" fillOpacity=".9" stroke="#bae6fd" /><path d={`M30 ${y + 8}v-16m6 16v-10m6 10v-20`} stroke="#38bdf8" strokeWidth="2" /><text x="80" y={y + 4} textAnchor="middle" fill="#075985" fontSize="10">{["Systems", "Applications", "Data sources"][index]}</text></g>)}
      <g data-ds-float><rect x="191" y="144" width="118" height="112" rx="30" fill="white" fillOpacity=".93" stroke="#38bdf8" /><rect x="205" y="158" width="90" height="84" rx="22" fill="#e0f2fe" /><path d="M234 181h32m-32 9h32m-32 9h22" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" /><text x="250" y="221" textAnchor="middle" fill="#075985" fontSize="10" fontWeight="600">DATA STRATEGY</text></g>
      <g data-ds-float><rect x="370" y="78" width="116" height="84" rx="20" fill="white" fillOpacity=".9" stroke="#bae6fd" /><path data-ds-draw pathLength="1" d="m387 123 15-13 13 6 19-22 16 9 18-13" stroke="#0ea5e9" strokeWidth="1.6" /><text x="428" y="145" textAnchor="middle" fill="#075985" fontSize="10">Clearer insights</text></g>
      <g data-ds-float><rect x="370" y="238" width="116" height="84" rx="20" fill="white" fillOpacity=".9" stroke="#bae6fd" /><circle cx="428" cy="267" r="13" fill="#e0f2fe" /><path d="m421 267 5 5 9-11" stroke="#0284c7" strokeWidth="1.5" /><text x="428" y="306" textAnchor="middle" fill="#075985" fontSize="10">Informed decisions</text></g>
    </svg>
    <p className="text-center text-[9px] font-medium tracking-[.16em] text-sky-700 uppercase">Connect the information. Clarify the direction.</p>
  </div>;
}
