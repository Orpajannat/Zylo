import { getImageProps } from "next/image";

/* Final prompts used with the built-in imagegen tool.
Desktop: Use case: stylized-concept. Asset type: a continuous generated background for a premium AI Strategy and enterprise big-data services website. Primary request: make AI COMPUTING and connected DATA infrastructure immediately recognizable in a sophisticated photorealistic product visualization. On the RIGHT HALF, a close three-quarter view of a real-looking enterprise AI accelerator processor mounted in an immaculate white ceramic circuit board, with a brushed silver square chip cover bearing ONLY the small simple engraving 'AI'. Precise sky-blue circuit traces branch from the processor to several practical low-profile memory and network modules on the same board, suggesting parallel processing and connected data sources. Include a restrained small grid of blue connection nodes along the far-right board edge. Everything is physically attached to the board, believable hardware and fine engineering detail, no floating objects. LEFT HALF and upper left are an almost empty luminous white tabletop and very shallow-focus pale board surface, intentionally quiet for dark navy website text. Bright soft studio daylight, white and sky-blue palette, tactile ceramic, brushed aluminum, fine copper-blue traces, gentle natural shadows, wide 16:9 landscape framing. This should feel like high-end enterprise AI infrastructure photography rather than a futuristic movie scene. No human faces, brains, robots, hands, desks with monitors, office rooms, servers in a dark corridor, glass ribbons, floating cubes, purple, neon, logos, brand names, other letters or numerals, invented performance statistics, watermark or webpage layout. Illustrative AI hardware, not an actual Zylo product.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 mobile composition of the supplied AI processor background for the same AI Strategy webpage. Preserve the same physically mounted silver AI accelerator cover with the exact small engraving 'AI', white ceramic board, sky-blue circuit traces, dark memory chips and real network connectors. Recompose so the board and recognizable AI chip occupy the LOWER RIGHT half and the upper half is quiet luminous white tabletop with very soft natural shadows for navy mobile website text. Keep the fine engineering detail and connected blue circuit pathways recognizable, the chip large enough to identify on a phone. Same bright photorealistic product visualization, tactile brushed aluminum and ceramic, white and sky-blue palette. No extra text, numerals, logos, people, robots, brains, floating shapes, neon, purple, dark scenery, watermark or web UI. A single coherent close-up scene, not a collage. The original supplied image is the visual reference.
*/

const paths = [
  "M-80 230C170 40 425 380 710 205S1080 80 1300 210",
  "M-80 650C180 450 490 750 810 540S1130 410 1300 570",
];

export default function Background() {
  const common = { alt: "", sizes: "110vw", loading: "eager", fetchPriority: "high" };
  const { props: desktop } = getImageProps({ ...common, src: "/image/ai-strategy/ai-computing.webp", width: 1672, height: 941 });
  const { props: mobile } = getImageProps({ ...common, src: "/image/ai-strategy/ai-computing-mobile.webp", width: 941, height: 1672 });
  return <div data-ai-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
    <div data-ai-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
      <div data-ai-photo className="absolute -inset-[4%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-white/65 md:bg-white/40" />
      <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-white/10" />
      <svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35">
        {paths.map(d => <g key={d}><path data-ai-background-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-ai-background-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 18" /><circle data-ai-background-particle r="2.5" fill="#0ea5e9" /></g>)}
      </svg>
      <div data-ai-progress className="absolute inset-x-0 top-0 h-0.5 origin-left bg-sky-400/70" />
    </div>
  </div>;
}
