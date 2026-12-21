import { Fragment } from "react";
import { siteContainerClass } from "../layout/layoutClasses";

export const containerClass = siteContainerClass;

export function Arrow({ className = "size-5" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export function Eyebrow({ children, className = "", light = false }) {
  return <p className={`flex items-center gap-3 text-[10px] font-semibold tracking-[.18em] uppercase ${light ? "text-sky-300" : "text-sky-700"} ${className}`}><span data-cs-eyebrow-line aria-hidden="true" className="h-px w-7 shrink-0 origin-left bg-sky-500" />{children}</p>;
}

export function Words({ text }) {
  const words = text.split(" ");
  return words.map((word, index) => <Fragment key={`${word}-${index}`}><span className="inline-block overflow-hidden pb-[.12em] align-bottom"><span data-cs-word className="inline-block">{word}</span></span>{index < words.length - 1 ? " " : null}</Fragment>);
}

