import { Fragment } from "react";
import { siteContainerClass } from "../layout/layoutClasses";

export const containerClass = siteContainerClass;

export function Arrow({ className = "size-5" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export function Eyebrow({ children, light = false }) {
  return <p className={`flex items-center gap-3 text-[10px] font-semibold tracking-[.18em] uppercase ${light ? "text-sky-300" : "text-sky-700"}`}><span data-op-eyebrow-line aria-hidden="true" className="h-px w-7 shrink-0 origin-left bg-sky-500" />{children}</p>;
}

export function Words({ text }) {
  const words = text.split(" ");
  return words.map((word, index) => <Fragment key={`${word}-${index}`}><span className="inline-block overflow-hidden pb-[.12em] align-bottom"><span data-op-word className="inline-block">{word}</span></span>{index < words.length - 1 ? " " : null}</Fragment>);
}

export function BenefitIcon({ type }) {
  const paths = {
    expertise: "m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z",
    collaboration: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7-1a3 3 0 0 0 0-6M3 20v-2a6 6 0 0 1 12 0v2m2-6a5 5 0 0 1 4 5v1",
    global: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z",
    future: "M4 20h16M6 16v-4m6 4V8m6 8V4M5 7l5-3 4 1 5-3",
    quality: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6",
    impact: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-4 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5-1v2",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d={paths[type]} /></svg>;
}
