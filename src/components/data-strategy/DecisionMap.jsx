const routes = [
  "M100 44C140 44 140 100 183 100",
  "M100 100H183",
  "M100 156C140 156 140 100 183 100",
  "M305 100C345 100 345 62 385 62",
  "M305 100C345 100 345 138 385 138",
];

export default function DecisionMap() {
  return <div data-ds-map className="mx-auto w-full max-w-[560px]" aria-hidden="true">
    <svg viewBox="0 0 500 200" fill="none" className="h-auto w-full">
      <circle data-ds-map-orbit cx="250" cy="100" r="80" stroke="#25617d" strokeDasharray="1 10" />
      {routes.map((d, index) => <g key={d}><path data-ds-map-route data-ds-draw pathLength="1" d={d} stroke="#28759b" strokeWidth="1.4" /><circle data-ds-map-particle data-route={index} cx={index < 3 ? 100 : 305} cy={index < 3 ? [44, 100, 156][index] : 100} r="3" fill="#38bdf8" /></g>)}
      {[44, 100, 156].map((y, index) => <g key={y} data-ds-float><rect x="8" y={y - 19} width="104" height="38" rx="8" fill="#11384f" stroke="#28516a" /><text x="60" y={y + 4} textAnchor="middle" fill="#cbe9f8" fontSize="11">{["Systems", "Applications", "Data sources"][index]}</text></g>)}
      <g data-ds-float><rect x="183" y="63" width="122" height="74" rx="14" fill="#0c91c7" /><path d="M233 80h23m-23 7h23m-23 7h15" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" /><text x="244" y="118" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Data strategy</text></g>
      {[[62, "Clearer insights"], [138, "Better decisions"]].map(([y, label]) => <g key={label} data-ds-float><rect x="378" y={y - 21} width="114" height="42" rx="8" fill="#11384f" stroke="#28759b" /><text x="435" y={y + 4} textAnchor="middle" fill="#cbe9f8" fontSize="11">{label}</text></g>)}
    </svg>
  </div>;
}
