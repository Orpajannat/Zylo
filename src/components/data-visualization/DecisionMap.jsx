const paths = [
  "M67 238C91 235 103 212 127 218S170 198 194 205 218 183 247 178",
  "M302 218C325 205 337 212 357 195S396 208 417 183 439 184 451 171",
];

export default function DecisionMap() {
  return <div data-dv-map className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
    <svg viewBox="0 0 500 400" fill="none" className="h-auto w-full overflow-visible">
      <circle data-dv-map-orbit cx="250" cy="200" r="177" stroke="#7dd3fc" strokeDasharray="1 13" />
      <rect x="24" y="55" width="452" height="290" rx="25" fill="white" fillOpacity=".94" stroke="#bae6fd" />
      <path d="M24 93h452" stroke="#e0f2fe" /><circle cx="45" cy="75" r="3" fill="#0ea5e9" /><circle cx="57" cy="75" r="3" fill="#7dd3fc" /><circle cx="69" cy="75" r="3" fill="#bae6fd" /><text x="451" y="79" textAnchor="end" fill="#075985" fontSize="8" letterSpacing="1.3">BUSINESS VIEW</text>
      {["Performance","Operations","Finance"].map((label,index) => <g data-dv-float key={label}><rect x={44+index*140} y="108" width="130" height="38" rx="11" fill="#f0f9ff" stroke="#e0f2fe" /><circle cx={59+index*140} cy="127" r="2.5" fill="#38bdf8" /><text x={71+index*140} y="130" fill="#075985" fontSize="9">{label}</text></g>)}
      <rect x="44" y="160" width="222" height="166" rx="15" fill="#f8fcff" stroke="#e0f2fe" /><text x="59" y="181" fill="#075985" fontSize="9">Patterns over time</text><path d="M60 305h190M60 267h190M60 228h190" stroke="#e0f2fe" strokeDasharray="2 5" />
      {[35,50,42,68,62,88,75,102].map((height,index) => <rect data-dv-bar key={index} x={66+index*23} y={305-height} width="13" height={height} rx="3" fill={index===7?"#0ea5e9":"#bae6fd"} />)}
      <rect x="281" y="160" width="175" height="76" rx="15" fill="#f8fcff" stroke="#e0f2fe" /><rect x="281" y="247" width="175" height="79" rx="15" fill="#f8fcff" stroke="#e0f2fe" />
      <circle cx="322" cy="286" r="22" stroke="#e0f2fe" strokeWidth="8" /><path data-dv-draw pathLength="1" d="M322 264a22 22 0 0 1 20 31" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" /><path d="M362 272h71m-71 14h52m-52 14h61" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
      {paths.map(d => <g key={d}><path data-dv-map-route data-dv-draw pathLength="1" d={d} stroke="#0284c7" strokeWidth="1.7" /><circle data-dv-map-particle r="3" fill="#0ea5e9" /></g>)}
    </svg>
    <p className="text-center text-[9px] font-medium tracking-[.13em] text-sky-700 uppercase">Illustrative dashboard · Your KPIs, your view.</p>
  </div>;
}
