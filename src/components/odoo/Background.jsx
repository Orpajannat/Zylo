import { getImageProps } from "next/image";

/* Final prompts used with the built-in imagegen tool.
Desktop: Use case: stylized-concept. Asset type: a distinctly different continuous background for an Odoo ERP implementation webpage. Input image role: supplied Odoo wordmark is a branding reference only. Primary request: a premium tactile 3D miniature BUSINESS OPERATIONS DIORAMA, with absolutely no computers, laptops, tablets, monitors, phones, screens or dashboards. An elegant isometric scene on a continuous matte white architectural base concentrated in the RIGHT HALF. A low central white circular hub carries the supplied lowercase Odoo wordmark accurately, small and understated in its original plum. Six recognizable small business-operation models surround it on the same base, each joined to the hub by a precise sky-blue route physically inset into the base: miniature inventory shelving with blue and white cartons; a small shopping bag and sales-order slip; a folded invoice ledger and simple blue calculator without numerals; two practical interlocking manufacturing gears; a procurement trolley carrying one carton; a customer-contact card represented by simple human profile icons. All elements are grounded, beautifully proportioned, carefully arranged, with sophisticated paper-craft and ceramic materials, subtle edge detail and soft ambient occlusion. Clear concept: one ERP platform connects the departments of a business. LEFT TWO THIRDS and upper-left are almost empty luminous white floor, with only a whisper of blue reflected light for navy page typography. White and sky-blue palette; original plum appears ONLY in the tiny Odoo logo, no purple scenery. Wide 16:9 composition, premium studio product-render quality, soft daylight shadows, calm enterprise editorial style, imaginative but clean and not childish. No people, realistic hands, additional words, readable numbers, invented business figures, floating cubes, glass ribbons, holographic panels, code, neon, dark backgrounds, watermark or webpage mockup. Make the diorama and its connected miniature operations the unmistakable focal subject, visually unrelated to an office workstation photograph. This is an illustrative concept, not actual Odoo software or a client installation.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 mobile background of the supplied Odoo ERP miniature operations diorama. Preserve the SAME tactile connected-business model: a central low white hub with the accurate original plum lowercase Odoo wordmark, sky-blue inset connecting routes, miniature stock shelves and blue cartons, customer-profile cards, shopping bag and sales slip, procurement trolley, interlocking manufacturing gears, invoice ledger and small blue calculator. Recompose the entire connected model into the LOWER RIGHT half of a tall portrait, keeping the Odoo hub and operation objects large enough to recognize. Upper half and left central area are quiet luminous white architectural floor with very soft pale blue reflected light for navy mobile typography. Maintain the sophisticated ceramic and paper-craft materials, soft studio daylight, subtle shadows, white and sky-blue palette, premium isometric product-render quality. All objects physically grounded on one coherent base. No laptops, computers, monitors, tablets, phones, dashboards, floating UI, additional writing or numbers, people, hands, abstract cubes, glass ribbons, purple scenery, neon, dark backgrounds, watermark or webpage mockup. This is a single coherent diorama, not a collage.
*/

const paths = [
  "M-80 230C170 40 425 380 710 205S1080 80 1300 210",
  "M-80 650C180 450 490 750 810 540S1130 410 1300 570",
];

export default function Background() {
  const common = { alt: "", sizes: "110vw", loading: "eager", fetchPriority: "high" };
  const { props: desktop } = getImageProps({ ...common, src: "/image/odoo/connected-operations.webp", width: 1672, height: 941 });
  const { props: mobile } = getImageProps({ ...common, src: "/image/odoo/connected-operations-mobile.webp", width: 941, height: 1672 });
  return <div data-od-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
    <div data-od-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
      <div data-od-photo className="absolute -inset-[4%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-white/50 md:bg-white/25" />
      <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-white/10" />
      <svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35">
        {paths.map(d => <g key={d}><path data-od-background-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-od-background-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 18" /><circle data-od-background-particle r="2.5" fill="#0ea5e9" /></g>)}
      </svg>
      <div data-od-progress className="absolute inset-x-0 top-0 h-0.5 origin-left bg-sky-400/70" />
    </div>
  </div>;
}
