import { Fragment } from "react";
import { siteContainerClass } from "../layout/layoutClasses";

export const container = siteContainerClass;
export const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600";
export const sectionSpace = "py-14 sm:py-20 lg:py-28";

export function Section({ children, className = "", ...props }) {
  return <section data-ms-section {...props} className={`${sectionSpace} ${className}`}><div className={container}>{children}</div></section>;
}

export function Icon({ name = "arrow", className = "size-5" }) {
  const paths = {
    arrow: ["M5 12h14m-6-6 6 6-6 6"],
    bars: ["M4 20V12h4v8M10 20V8h4v12M16 20V4h4v16"],
    search: ["M16 16l5 5", "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z", "m5 12 3-4 3 2 3-4"],
    trend: ["M3 19h18M4 15l5-6 4 3 7-9m-5 0h5v5"],
    route: ["M4 4h7v7H4zM13 13h7v7h-7zM11 7h6v6M7 11v6h6"],
    target: ["M21 12a9 9 0 1 1-9-9", "M17 12a5 5 0 1 1-5-5", "m12 12 8-8m-4 0h4v4"],
    people: ["M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-3a6 6 0 0 1 12 0v3M17 4a4 4 0 0 1 0 7m1 3a5 5 0 0 1 4 5v2"],
    shield: ["m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4Z", "m8 12 3 3 5-6"],
    support: ["M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v7H3zM17 12h4v7h-4zM17 19c0 2-3 3-5 3"],
    layers: ["m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"],
    check: ["m5 12 4 4L19 6"],
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{(paths[name] || paths.arrow).map(d => <path key={d} d={d} />)}</svg>;
}

export function Eyebrow({ children, light = false }) {
  return <p className={`flex items-center gap-3 text-[10px] font-semibold tracking-[.17em] uppercase ${light ? "text-sky-300" : "text-sky-700"}`}><span aria-hidden="true" className="h-px w-7 shrink-0 bg-sky-500" />{children}</p>;
}

export function Words({ text }) {
  return text.split(" ").map((word, index, words) => <Fragment key={word + index}><span className="inline-block overflow-hidden pb-[.12em] align-bottom"><span data-ms-word className="inline-block">{word}</span></span>{index < words.length - 1 ? " " : null}</Fragment>);
}

export function SectionHeading({ eyebrow, title, text, displayClass, id, light = false }) {
  return <div data-ms-heading className={`mb-9 grid gap-5 sm:mb-12 lg:items-end lg:gap-16 ${text ? "lg:grid-cols-[1.2fr_.8fr]" : ""}`}><div><div data-ms-reveal><Eyebrow light={light}>{eyebrow}</Eyebrow></div><h2 id={id} aria-label={title} className={`${displayClass} mt-5 max-w-[820px] text-[clamp(32px,4.2vw,60px)] leading-[1.04] font-medium tracking-[-.05em] ${light ? "text-white" : "text-slate-900"}`}><Words text={title} /></h2></div>{text && <p data-ms-reveal className={`max-w-[380px] text-sm leading-[1.9] lg:justify-self-end ${light ? "text-slate-300" : "text-slate-600"}`}>{text}</p>}</div>;
}
