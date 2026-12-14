import { getImageProps } from "next/image";

/* Final prompts used with the built-in imagegen tool.
Desktop: Use case: product-mockup. Asset type: one continuous panoramic background for a premium DATA VISUALIZATION and Power BI services webpage. Primary request: make business dashboards and clear visual reporting immediately recognizable. A beautifully photographed large thin silver tablet with a white bezel, angled naturally on a low stand on the RIGHT HALF of a luminous white tabletop. Its screen displays one coherent professional unbranded business-intelligence dashboard: carefully aligned white panels, crisp sky-blue column charts, a restrained blue trend line, a small blue heatmap, and a simple category breakdown. The screen looks like believable modern enterprise reporting software, not a futuristic hologram. Beside it, two neatly aligned matte white printed report sheets show small blue charts, with a sky-blue pen at the lower-right edge. No readable words, letters, numerals, invented financial metrics or brand logos on the screen or paper. LEFT HALF and upper-left remain quiet white tabletop and soft near-white wall with natural daylight shadows, giving generous negative space for navy website text. Premium editorial product photography, realistic glass reflections and brushed metal, white and sky-blue palette, wide 16:9 landscape. Keep the tablet and chart details concentrated at the right so the subject remains recognizable with responsive cropping. This must be visually distinct from twin desktop monitors, a CPU board, a server room, and an office meeting scene. No people or hands, readable statistics, floating UI windows, glass ribbons, decorative cubes, neon, purple, dark cyber imagery, watermark or webpage mockup. The dashboard is a synthetic illustration of visualization capabilities, not a real Zylo client report.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 mobile background for the same Data Visualization and Power BI services webpage. Recompose the supplied silver tablet and printed business charts scene into a tall portrait. Preserve the tablet on its realistic low stand, recognizable aligned white dashboard panels with sky-blue bar charts, line plots, heatmap and category chart, two white report sheets with blue charts, and the sky-blue pen. Place the tablet and reports in the LOWER RIGHT half. Keep the upper half and left central area a quiet luminous white wall and tabletop with soft natural daylight shadows for navy mobile website text. The tablet display remains large enough for the charts to be recognizable on a phone. Same premium photorealistic product photography, white and sky-blue palette, realistic glass and metal surfaces. No people, hands, brand logos, readable words or numbers, actual client metrics, floating UI panels, holograms, neon, purple, dark imagery, watermark or webpage layout. One coherent scene, not a collage. The supplied image is the visual reference.
*/

const paths = [
  "M-80 230C170 40 425 380 710 205S1080 80 1300 210",
  "M-80 650C180 450 490 750 810 540S1130 410 1300 570",
];

export default function Background() {
  const common = { alt: "", sizes: "110vw", loading: "eager", fetchPriority: "high" };
  const { props: desktop } = getImageProps({ ...common, src: "/image/data-visualization/dashboard-workspace.webp", width: 1672, height: 941 });
  const { props: mobile } = getImageProps({ ...common, src: "/image/data-visualization/dashboard-workspace-mobile.webp", width: 941, height: 1672 });
  return <div data-dv-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
    <div data-dv-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
      <div data-dv-photo className="absolute -inset-[4%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-white/65 md:bg-white/40" />
      <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-white/10" />
      <svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35">
        {paths.map(d => <g key={d}><path data-dv-background-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-dv-background-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 18" /><circle data-dv-background-particle r="2.5" fill="#0ea5e9" /></g>)}
      </svg>
      <div data-dv-progress className="absolute inset-x-0 top-0 h-0.5 origin-left bg-sky-400/70" />
    </div>
  </div>;
}
