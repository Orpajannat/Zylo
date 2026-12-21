const routes = [
  "M83 73C83 112 260 94 260 132",
  "M260 73V132",
  "M437 73C437 112 260 94 260 132",
  "M224 214C224 244 140 236 140 270",
  "M296 214C296 244 380 236 380 270",
];

export default function DecisionMap() {
  return <div data-ai-map aria-hidden="true" className="px-3 pt-5 pb-3 sm:px-5">
    <svg viewBox="0 0 520 340" fill="none" className="h-auto w-full">
      {routes.map((d, index) => <g key={d}><path data-ai-map-route data-ai-draw pathLength="1" d={d} stroke="#88c5dc" strokeWidth="1.5" /><circle data-ai-map-particle cx={index < 3 ? [83,260,437][index] : [224,296][index-3]} cy={index < 3 ? 73 : 214} r="3" fill="#0284c7" className="motion-reduce:hidden" /></g>)}
      {[[83,"Event streams","Connect signals"],[260,"Data lakes","Bring data together"],[437,"Cloud platforms","Scale the foundation"]].map(([x,title,detail]) => <g data-ai-map-source key={title}><rect x={x-73} y="16" width="146" height="57" rx="12" fill="#f5f9fc" stroke="#dfebf2" /><text x={x} y="41" textAnchor="middle" fill="#0f2e43" fontSize="12" fontWeight="600">{title}</text><text x={x} y="58" textAnchor="middle" fill="#64748b" fontSize="9">{detail}</text></g>)}
      <rect data-ai-map-pulse x="140" y="124" width="240" height="98" rx="24" stroke="#38bdf8" strokeOpacity=".5" />
      <rect x="148" y="132" width="224" height="82" rx="17" fill="#0b293e" />
      <g stroke="#7dd3fc" strokeWidth="1.5"><rect x="177" y="153" width="36" height="36" rx="7" /><path d="M188 148v5m14-5v5m-14 36v5m14-5v5m-30-30h5m-5 14h5m36-14h5m-5 14h5" /><rect x="187" y="163" width="16" height="16" rx="3" /></g>
      <text x="230" y="170" fill="white" fontSize="14" fontWeight="600">AI foundation</text><text x="230" y="188" fill="#a7d6e9" fontSize="9">GOVERNED · CONNECTED</text>
      {[[140,"Analytics","A clearer business view","#edf8f6","#bce3d7"],[380,"AI workloads","Ready for your use case","#edf6fc","#bfdff0"]].map(([x,title,detail,bg,border]) => <g key={title}><rect x={x-87} y="270" width="174" height="59" rx="12" fill={bg} stroke={border} /><text x={x} y="295" textAnchor="middle" fill="#0f2e43" fontSize="13" fontWeight="600">{title}</text><text x={x} y="313" textAnchor="middle" fill="#64748b" fontSize="9">{detail}</text></g>)}
    </svg>
    <p className="mt-2 text-center text-[8px] font-medium tracking-[.12em] text-slate-500 uppercase">Illustrative architecture · Shaped around your business</p>
  </div>;
}
