const nodes = [
  { label: "Sales", x: 82, y: 66, color: "#0284c7", background: "#edf6fc" },
  { label: "Inventory", x: 82, y: 180, color: "#0f766e", background: "#edf8f4" },
  { label: "Accounting", x: 82, y: 294, color: "#714b67", background: "#f5edf3" },
  { label: "Projects", x: 438, y: 66, color: "#714b67", background: "#f5edf3" },
  { label: "Manufacturing", x: 438, y: 180, color: "#0284c7", background: "#edf6fc" },
  { label: "Commerce", x: 438, y: 294, color: "#a16207", background: "#fcf6e9" },
];

export default function DecisionMap() {
  return <div data-od-map aria-hidden="true" className="px-3 pt-5 pb-4 sm:px-5">
    <svg viewBox="0 0 520 360" fill="none" className="h-auto w-full">
      {nodes.map(node => <g key={node.label}><path data-od-map-route data-od-draw pathLength="1" d={`M260 180C${node.x<260?180:340} 180 ${node.x<260?180:340} ${node.y} ${node.x} ${node.y}`} stroke="#c6dce8" strokeWidth="1.5" /><circle data-od-map-particle cx="260" cy="180" r="3" fill="#0284c7" className="motion-reduce:hidden" /></g>)}
      {nodes.map(node => <g data-od-map-node key={node.label}><rect x={node.x-72} y={node.y-37} width="144" height="74" rx="13" fill={node.background} stroke="#e2e8f0" /><rect x={node.x-12} y={node.y-25} width="24" height="24" rx="7" fill="white" /><path d={`M${node.x-6} ${node.y-18}h12m-12 5h12m-12 5h7`} stroke={node.color} strokeWidth="1.4" strokeLinecap="round" /><text x={node.x} y={node.y+19} textAnchor="middle" fill="#0f2e43" fontSize="12" fontWeight="500">{node.label}</text><circle cx={node.x+57} cy={node.y-24} r="2" fill={node.color} opacity=".5" /></g>)}
      <rect data-od-map-pulse x="173" y="126" width="174" height="108" rx="28" stroke="#a894a2" strokeOpacity=".5" />
      <rect x="181" y="134" width="158" height="92" rx="21" fill="#0b293e" /><text x="260" y="178" textAnchor="middle" fill="white" fontSize="34" fontWeight="600" letterSpacing="-1">odoo</text><text x="260" y="201" textAnchor="middle" fill="#bcd5e4" fontSize="9" letterSpacing="1">SHARED WORKFLOWS</text>
    </svg>
    <p className="mt-2 text-center text-[8px] font-medium tracking-[.12em] text-slate-500 uppercase">Illustrative app connections · One shared system</p>
  </div>;
}
