import Image from "next/image";

/* Final image generation prompts (built-in imagegen):
Desktop: Use case: photorealistic-natural. Asset type: one continuous panoramic background behind all sections of an enterprise data analytics CASE STUDIES website. Create a premium, realistic editorial photograph of an enterprise analytics and integrated systems workspace, not generic architecture. A bright white high-tech operations room with a small row of elegant workstations and large wide analytics monitors on the far right, an orderly glass-front server rack nearby, thin blue networking status lights, white acoustic ceilings, real practical cabling neatly hidden, and generous soft daylight. Monitor content consists only of subtle blue-white chart shapes and data visualization patterns seen out of focus, no legible text, no invented business numbers. Viewpoint from an empty spacious foreground, wide 16:9. Keep the entire left two-thirds and central foreground calm luminous pale white, with equipment concentrated at the right and lower edges, so dark navy page typography can overlay the photograph across many sections. White and sky-blue color mood with realistic photographic textures and natural depth. This must clearly communicate analytics, business intelligence, data infrastructure and connected enterprise systems. No abstract glass ribbons, floating cubes, sculptural monoliths, outdoor campus, city skyline, people, brand logos, UI layout, readable letters, numbers, fake company names, watermarks, purple or dark sci-fi lighting. The photo is illustrative, not a real client's environment.
Mobile: Use case: style-transfer. Asset type: portrait 9:16 responsive mobile background for the same enterprise analytics case studies website. Recompose the supplied photographic enterprise analytics workspace into a vertical photograph. Match its real white-and-sky-blue daylight room, glass-enclosed practical server racks, and analytics workstations with blue-white blurred charts. Keep the equipment at the far right edge and lower right third, with the left and central two-thirds almost empty bright white space for dark navy website typography. Real camera perspective, soft clean daylight, architectural photograph quality, believable white ceiling and floor. No people, abstract floating shapes, glass ribbons, data cubes, readable text or numbers, logos, watermark or UI panels. This is an illustrative background, not a client's actual environment.
*/

// Generated with the built-in imagegen tool. Decorative environment imagery,
// not a photograph of a client. Both assets depict the same analytics workspace.
// Prompt direction: realistic bright white enterprise analytics workspace,
// sky-blue monitors and glass-enclosed server racks on the right, spacious
// daylight foreground for navy copy; no people, logos or readable data.
// Mobile prompt: recompose the desktop reference in portrait with matching
// materials, daylight and equipment, keeping the center and left quiet.
const streams = [
  "M-100 190C180 10 400 360 710 180S1150 20 1320 190",
  "M-100 570C200 360 390 720 710 520S1120 370 1330 520",
  "M-100 380C240 170 510 560 850 350S1170 220 1320 330",
];

export default function Background() {
  return (
    <div data-cs-background className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div data-cs-backdrop-viewport className="sticky top-0 h-svh overflow-hidden bg-sky-50">
        <div data-cs-backdrop-photo className="absolute -inset-[4%]">
          <Image src="/image/case-studies/analytics-workspace.webp" alt="" fill sizes="100vw" loading="eager" className="hidden object-cover object-[65%_center] md:block" />
          <Image src="/image/case-studies/analytics-workspace-mobile.webp" alt="" fill sizes="100vw" loading="eager" className="object-cover object-[70%_center] md:hidden" />
        </div>
        <div className="absolute inset-0 bg-white/65 md:bg-white/50" />
        <div className="absolute inset-0 bg-linear-to-r from-white/85 via-white/35 to-white/10" />
        <svg data-cs-ambient-svg viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-45">
          {streams.map((d, index) => <g key={d}><path data-cs-stream-route d={d} stroke="#7dd3fc" strokeWidth=".75" /><path data-cs-stream d={d} stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 16" opacity=".5" /><circle data-cs-particle data-stream={index} r="3" fill="#0ea5e9" /></g>)}
        </svg>
      </div>
    </div>
  );
}
