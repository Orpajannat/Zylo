import { getImageProps } from "next/image";

/* Final prompts used with the built-in imagegen tool.
Desktop: Use case: stylized-concept. Asset type: a distinct panoramic continuous background for a Microsoft Cloud and Azure enterprise services webpage. Primary request: a premium architectural visualization of CLOUD COMPUTING INFRASTRUCTURE. On the RIGHT HALF, show a sophisticated cutaway of a bright modern hyperscale data-center building: long precise rows of white and silver server cabinets visible through a clean glass facade, elegant sky-blue network conduits running into the floor, roof terraces and restrained contemporary architecture. The building rises gently above a soft bank of luminous white atmospheric cloud, communicating enterprise cloud infrastructure through recognizable physical computing equipment. A few fine sky-blue connection routes run between the building and two distant small branch buildings along the far-right horizon, suggesting hybrid connectivity. The LEFT TWO THIRDS and upper-left are spacious near-white sky and softly lit cloud with almost no detail, designed for dark navy website typography. Wide 16:9 composition, premium realistic architectural materials and scale, soft daylight, white and sky-blue palette, subtle glass reflections, calm and credible enterprise art direction. This is a conceptual architecture illustration, not a real Microsoft facility or Zylo client site. Strong horizontal perspective rather than a circular hub or radial diorama. No computers on desks, laptops, tablets, software dashboards, people, hands, logos, readable words or numbers, AI chips, inventory props, miniature business-module icons, floating cubes, ribbons, neon, purple, dark cyber imagery, watermark or webpage mockup. Make the server architecture and cloud environment the unmistakable focal subject, concentrated toward the right for responsive cropping.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 mobile version of the supplied Microsoft Cloud infrastructure background. Preserve the same bright modern glass-fronted cloud data-center building with recognizable white and silver server rows, sky-blue network conduits, subtle roof planting, distant small connected branch buildings, and luminous atmospheric white cloud layer. Recompose the building into the LOWER RIGHT half of the portrait. Upper half and left central area are quiet near-white sky with very soft sky-blue daylight for navy mobile typography. Keep the server cabinets and cloud context recognizable at phone size. Same premium architectural visualization, realistic materials, elegant horizontal building lines, soft daylight, white and sky-blue palette. It is a conceptual cloud architecture illustration, not an actual Microsoft or Zylo facility. No laptops, tablets, desks, people, logos, readable text, numbers, floating UI panels, circular business dioramas, AI processors, purple, neon, dark cyber imagery, watermark, collage or webpage layout. One coherent architectural scene.
*/

const paths = [
  "M-80 230C170 40 425 380 710 205S1080 80 1300 210",
  "M-80 650C180 450 490 750 810 540S1130 410 1300 570",
];

export default function Background() {
  const common = { alt: "", sizes: "110vw", loading: "eager", fetchPriority: "high" };
  const { props: desktop } = getImageProps({ ...common, src: "/image/microsoft/cloud-infrastructure.webp", width: 1672, height: 941 });
  const { props: mobile } = getImageProps({ ...common, src: "/image/microsoft/cloud-infrastructure-mobile.webp", width: 941, height: 1672 });
  return <div data-ms-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
    <div data-ms-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
      <div data-ms-photo className="absolute -inset-[4%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-white/50 md:bg-white/30" />
      <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/50 to-white/10" />
      <svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-35">
        {paths.map(d => <g key={d}><path data-ms-background-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-ms-background-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2 18" /><circle data-ms-background-particle r="2.5" fill="#0ea5e9" /></g>)}
      </svg>
      <div data-ms-progress className="absolute inset-x-0 top-0 h-0.5 origin-left bg-sky-400/70" />
    </div>
  </div>;
}
