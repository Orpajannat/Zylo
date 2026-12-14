const routes = [
  "M75 90C150 90 130 155 210 155",
  "M75 200H210",
  "M75 310C150 310 130 245 210 245",
  "M290 155C350 155 330 200 420 200",
  "M290 245C350 245 330 200 420 200",
];

export default function DecisionMap() {
  return <div data-ai-map className="relative mx-auto w-full max-w-[540px]" aria-hidden="true">
    <svg viewBox="0 0 500 400" fill="none" className="h-auto w-full overflow-visible">
      <circle data-ai-map-orbit cx="250" cy="200" r="172" stroke="#7dd3fc" strokeDasharray="1 13" />
      {routes.map((d, index) => <g key={d}><path data-ai-map-route data-ai-draw pathLength="1" d={d} stroke="#7dd3fc" strokeWidth="1.5" /><circle data-ai-map-particle data-route={index} r="3" fill="#0ea5e9" /></g>)}
      {[90,200,310].map((y,index) => <g key={y} data-ai-float><rect x="16" y={y-25} width="118" height="50" rx="16" fill="white" fillOpacity=".94" stroke="#bae6fd" /><circle cx="34" cy={y} r="3" fill="#38bdf8" /><text x="86" y={y+4} textAnchor="middle" fill="#075985" fontSize="10">{["Event streams","Data lakes","Cloud platforms"][index]}</text></g>)}
      <g data-ai-float><rect x="193" y="126" width="114" height="148" rx="26" fill="white" fillOpacity=".94" stroke="#7dd3fc" /><rect x="207" y="140" width="86" height="120" rx="18" fill="#f0f9ff" /><path d="M229 168h42m-42 13h42m-42 13h42" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" /><circle cx="230" cy="214" r="3" fill="#0ea5e9" /><circle cx="250" cy="214" r="3" fill="#0ea5e9" /><circle cx="270" cy="214" r="3" fill="#0ea5e9" /><text x="250" y="244" textAnchor="middle" fill="#075985" fontSize="9" fontWeight="600">CONNECTED DATA</text></g>
      <g data-ai-float><rect x="375" y="142" width="111" height="116" rx="26" fill="white" fillOpacity=".94" stroke="#38bdf8" /><rect x="395" y="158" width="71" height="57" rx="16" fill="#e0f2fe" /><text x="430" y="195" textAnchor="middle" fill="#0284c7" fontSize="27" fontWeight="600">AI</text><text x="430" y="239" textAnchor="middle" fill="#075985" fontSize="9">READY TO BUILD</text></g>
    </svg>
    <p className="text-center text-[9px] font-medium tracking-[.15em] text-sky-700 uppercase">The intelligence starts with the foundation.</p>
  </div>;
}
