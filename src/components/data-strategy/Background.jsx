import { getImageProps } from "next/image";

/* Final prompts used with the built-in imagegen tool.
Desktop: Use case: photorealistic-natural. Asset type: continuous background for a Data Strategy and Data Analytics services website. Primary request: make DATA ANALYTICS immediately recognizable. A real premium analytics workstation on the RIGHT HALF: two large slim desktop monitors on a white desk, one showing a coherent unbranded white-and-sky-blue analytics dashboard with a clear time-series forecast line, grouped bar chart and scatter plot; the other showing a clear visual data pipeline with connected database symbols, a simple relational data model and structured rows of data. The screens should look like plausible professional analytics software, not random decorative code or a futuristic hologram. Synthetic illustrative chart geometry only, no readable words, letters, numerals, company names, logos or business statistics. Close three-quarter camera angle makes the screens the unmistakable focal subject, with a white keyboard and a small sky-blue desk accessory grounding them physically. LEFT HALF stays a quiet luminous white desk and pale wall with soft daylight for website text. White and sky-blue palette, real brushed metal, subtle screen reflections, believable monitor stands and cables, premium editorial technology photograph, wide 16:9. Calm bright lighting, crisp recognizable charts, clean professional composition. No glass board, handwritten curves on windows, empty meeting room, warehouse, server cabinets, floating cubes, abstract ribbons, purple, dark cyber imagery, people, watermark or fake Zylo office branding. This is an illustrative analytics environment, not a real customer installation.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 mobile background for the same Data Strategy and analytics webpage. Recompose the supplied real analytics workstation photograph into a tall portrait image. Preserve the two believable desktop monitors and their recognizable sky-blue analytics software: connected database pipeline and structured tables on one display, forecasting curve, bar chart, and scatter plot on the other. Preserve the white desk, silver stands, white keyboard and restrained blue stationery. Place the monitors and desk in the LOWER RIGHT half, with the upper half and left-central area a quiet luminous white wall with soft natural window shadows for dark navy mobile website copy. Keep both screens identifiable and chart geometry visible. Same photorealistic editorial style, natural daylight, white and sky-blue palette, no people or brand names. No readable words, letters or numbers, actual company statistics, logos, floating graphics, holograms, glass board, neon, purple, dark cyber imagery, or watermark. Single coherent workplace, not a collage, mock webpage or poster.
*/

const paths = [
  "M-80 230C170 40 425 380 710 205S1080 80 1300 210",
  "M-80 650C180 450 490 750 810 540S1130 410 1300 570",
];

export default function Background() {
  const common = { alt: "", sizes: "110vw", loading: "eager", fetchPriority: "high" };
  const { props: desktop } = getImageProps({ ...common, src: "/image/data-strategy/analytics-workstation.webp", width: 1672, height: 941 });
  const { props: mobile } = getImageProps({ ...common, src: "/image/data-strategy/analytics-workstation-mobile.webp", width: 941, height: 1672 });
  return <div data-ds-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
    <div data-ds-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
      <div data-ds-photo className="absolute -inset-[4%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-white/65 md:bg-white/45" />
      <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-white/10" />
      <svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35">
        {paths.map(d => <g key={d}><path data-ds-background-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-ds-background-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 18" /><circle data-ds-background-particle r="2.5" fill="#0ea5e9" /></g>)}
      </svg>
      <div data-ds-progress className="absolute inset-x-0 top-0 h-0.5 origin-left bg-sky-400/70" />
    </div>
  </div>;
}

