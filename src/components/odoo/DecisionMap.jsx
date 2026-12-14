const nodes = [
  { label: "Sales", x: 80, y: 95 }, { label: "Inventory", x: 250, y: 70 }, { label: "Accounting", x: 420, y: 95 },
  { label: "Projects", x: 80, y: 305 }, { label: "Manufacturing", x: 250, y: 330 }, { label: "Commerce", x: 420, y: 305 },
];

export default function DecisionMap() {
  return <div data-od-map className="relative mx-auto w-full max-w-[540px]" aria-hidden="true"><svg viewBox="0 0 500 400" fill="none" className="h-auto w-full overflow-visible"><circle data-od-map-orbit cx="250" cy="200" r="175" stroke="#7dd3fc" strokeDasharray="1 13" />{nodes.map(node => <g key={node.label}><path data-od-map-route data-od-draw pathLength="1" d={`M250 200Q${node.x} 200 ${node.x} ${node.y}`} stroke="#7dd3fc" strokeWidth="1.5" /><circle data-od-map-particle r="3" fill="#0ea5e9" /></g>)}<g data-od-float><circle cx="250" cy="200" r="18" fill="white" fillOpacity=".4" stroke="#7dd3fc" /><circle cx="250" cy="200" r="4" fill="#0ea5e9" /></g>{nodes.map(node => <g key={node.label} data-od-float><rect x={node.x-61} y={node.y-23} width="122" height="46" rx="15" fill="white" fillOpacity=".94" stroke="#bae6fd" /><circle cx={node.x-45} cy={node.y} r="2.5" fill="#38bdf8" /><text x={node.x+7} y={node.y+4} textAnchor="middle" fill="#075985" fontSize="10">{node.label}</text></g>)}</svg><p className="text-center text-[9px] font-medium tracking-[.14em] text-sky-700 uppercase">Illustrative connections · One shared way of working.</p></div>;
}
