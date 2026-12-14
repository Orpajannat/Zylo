import Image from "next/image";
import Link from "next/link";

const containerClassName = "mx-auto w-[calc(100%_-_112px)] max-w-[1440px] max-[1100px]:w-[calc(100%_-_64px)] max-[900px]:w-[calc(100%_-_48px)] max-[540px]:w-[calc(100%_-_40px)]";
const actionClassName = "group inline-flex min-h-12 items-center justify-center gap-[22px] rounded py-3 text-[13px] font-semibold no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#b4efff] motion-reduce:transition-none max-[540px]:gap-[13px] max-[540px]:text-xs";
const arrowClassName = "size-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transform-none motion-reduce:transition-none";

const capabilities = [
  { number: "01", name: "ERP implementation", detail: "Connect your operations", icon: "erp" },
  { number: "02", name: "Data platforms", detail: "Bring your data together", icon: "data" },
  { number: "03", name: "AI-driven automation", detail: "Make intelligence actionable", icon: "ai" },
];

function Icon({ type, className }) {
  const paths = {
    erp: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    data: "M20 6c0 2.2-16 2.2-16 0s16-2.2 16 0ZM4 6v6c0 2.2 16 2.2 16 0V6M4 12v6c0 2.2 16 2.2 16 0v-6",
    ai: "M8 8h8v8H8zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3",
    arrow: "M4 12h16m-6-6 6 6-6 6",
  };

  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-clip bg-[#041221] font-sans text-[#f6f9ff]" aria-labelledby="about-heading">
      <div className="relative">
        <div className={containerClassName}>
          <div className="relative z-2 w-[58%] pt-[76px] pb-[70px] min-[1600px]:pt-[94px] min-[1600px]:pb-[88px] max-[1100px]:w-[63%] max-[1100px]:py-[60px] max-[900px]:w-full max-[900px]:max-w-[700px] max-[900px]:pt-[54px] max-[900px]:pb-0 max-[540px]:pt-10">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-medium tracking-[.19em] text-[#bad1e1] uppercase max-[540px]:mb-[22px] max-[540px]:text-[10px]"><span className="h-px w-7 bg-[#6ddcfa]" />About Zylo</p>
            <h1 id="about-heading" className="max-w-[790px] text-[clamp(46px,4.4vw,76px)] leading-[1.075] font-medium tracking-[-.055em] text-balance max-[1100px]:text-[clamp(44px,4.8vw,54px)] max-[900px]:max-w-[680px] max-[900px]:text-[clamp(40px,6.5vw,58px)] max-[540px]:text-[clamp(34px,9.1vw,49px)] max-[540px]:leading-[1.12] max-[540px]:tracking-[-.045em]">
              Transforming fragmented systems into <span className="text-[#6ddcfa]">connected, intelligent enterprises.</span>
            </h1>
            <div className="mt-7 max-w-[540px] space-y-3 text-sm leading-[1.85] text-[#afc1d2] min-[1600px]:text-[15px] max-[900px]:max-w-[600px] max-[540px]:mt-[23px] max-[540px]:text-[13px]">
              <p>Zylo is a technology consulting and solution implementation company focused on ERP, data platforms, and AI-driven business automation.</p>
              <p>We help organizations turn fragmented systems and siloed data into connected, intelligent enterprises—so leaders can make faster, smarter decisions with confidence.</p>
            </div>
            <div className="mt-[30px] flex flex-wrap items-center gap-x-[26px] gap-y-4 max-[540px]:mt-[26px] max-[540px]:gap-x-5 max-[540px]:gap-y-3">
              <Link href="/contact#contact-form" className={`${actionClassName} bg-[#79dff8] px-5 text-[#052337] hover:bg-[#b4efff] max-[540px]:px-4`}>Let’s connect<Icon type="arrow" className={arrowClassName} /></Link>
              <Link href="/product" className={`${actionClassName} text-[#ecf7ff] hover:text-[#6ddcfa]`}>Explore our solutions<Icon type="arrow" className={arrowClassName} /></Link>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 max-[900px]:relative max-[900px]:mt-1.5 max-[900px]:h-[clamp(280px,52vw,440px)] max-[900px]:overflow-hidden max-[540px]:mt-3.5 max-[540px]:h-[270px]" aria-hidden="true">
          <Image
            src="/image/about-connected-systems.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 150vw, 100vw"
            preload
            className="object-cover object-[68%_50%] max-[900px]:left-[-50%]! max-[900px]:w-[150%]! max-[900px]:max-w-none max-[900px]:object-[80%_50%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#041221_0%,#041221f5_23%,#041221b8_42%,#04122115_65%),linear-gradient(0deg,#041221_0%,transparent_25%)] max-[900px]:bg-[linear-gradient(180deg,#041221,transparent_24%,transparent_76%,#041221)]" />
          <div className="absolute right-[max(56px,calc((100vw_-_1440px)/2))] bottom-10 flex items-center gap-2.5 font-mono text-[10px] tracking-[.035em] text-[#b6d0e0] max-[1100px]:right-8 max-[1100px]:text-[9px] max-[900px]:right-6 max-[900px]:bottom-[25px] max-[540px]:right-5 max-[540px]:bottom-[23px] max-[540px]:text-[8px]"><span className="size-[5px] rounded-full bg-[#6ddcfa] shadow-[0_0_12px_#6ddcfa80]" />Separate systems. Shared intelligence.</div>
        </div>
      </div>
      <div className={`${containerClassName} relative z-2 grid grid-cols-[1fr_3fr] border-t border-white/14 pt-[30px] pb-[34px] max-[1100px]:grid-cols-[.8fr_3fr] max-[900px]:grid-cols-1 max-[900px]:gap-[26px] max-[540px]:gap-6 max-[540px]:py-6 max-[540px]:pb-7`}>
        <div className="max-[900px]:flex max-[900px]:items-center max-[900px]:justify-between max-[900px]:gap-5">
          <span className="text-[9px] font-medium tracking-[.17em] text-[#86a0b7] uppercase">Our focus</span>
          <p className="mt-2.5 text-lg leading-[1.4] font-normal tracking-[-.02em] text-[#d7e5ee] max-[900px]:mt-0 max-[900px]:text-right max-[900px]:text-[15px] max-[540px]:text-[13px]">Built to work.<br className="max-[900px]:hidden" />{" "}Better together.</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-3 p-0 max-[540px]:grid-cols-1 max-[540px]:gap-5">
          {capabilities.map(({ number, name, detail, icon }) => (
            <li key={number} className="min-w-0 border-l border-white/10 px-7 max-[1100px]:px-5 max-[900px]:first:border-l-0 max-[900px]:first:pl-0 max-[900px]:last:pr-0 max-[540px]:grid max-[540px]:grid-cols-[32px_1fr] max-[540px]:gap-x-[13px] max-[540px]:border-b max-[540px]:border-b-white/8 max-[540px]:border-l-0 max-[540px]:px-0 max-[540px]:pb-5 max-[540px]:last:border-b-0 max-[540px]:last:pb-0">
              <div className="flex items-center justify-between text-[#6ddcfa] max-[540px]:row-span-2 max-[540px]:flex-col max-[540px]:items-start max-[540px]:justify-start max-[540px]:gap-[11px]"><Icon type={icon} className="size-[21px]" /><span className="font-mono text-[10px] text-[#6f899e] max-[540px]:text-[8px]">{number}</span></div>
              <h2 className="mt-[15px] mb-1.5 text-sm font-medium max-[540px]:mt-0 max-[540px]:mb-[5px]">{name}</h2>
              <p className="text-[11px] leading-[1.6] text-[#8da7bb]">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
