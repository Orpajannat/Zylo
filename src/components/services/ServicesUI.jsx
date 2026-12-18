export const containerClass = "container mx-auto min-w-0 px-4 sm:px-6 lg:px-8";

export function Arrow({ className = "size-5", diagonal = false }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M5 12h14m-6-6 6 6-6 6"} /></svg>;
}

export function Eyebrow({ children, dark = false }) {
  return <p className={`flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.16em] uppercase ${dark ? "text-[#8dbbc9]" : "text-[#587c8f]"}`}><span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${dark ? "bg-[#65d8ed]" : "bg-[#009cca]"}`} />{children}</p>;
}
