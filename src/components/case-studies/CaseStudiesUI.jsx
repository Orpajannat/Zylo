import { Fragment } from "react";

export const containerClass = "mx-auto w-[calc(100%_-_40px)] max-w-[1440px] sm:w-[calc(100%_-_64px)] xl:w-[calc(100%_-_112px)]";

export function Arrow({ className = "size-5" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export function Eyebrow({ children, className = "" }) {
  return <p className={`flex items-center gap-3 text-[10px] font-semibold tracking-[.18em] text-sky-700 uppercase ${className}`}><span className="size-1.5 shrink-0 rounded-full bg-sky-500" />{children}</p>;
}

export function Words({ text }) {
  const words = text.split(" ");
  return words.map((word, index) => <Fragment key={`${word}-${index}`}><span className="inline-block overflow-hidden pb-[.12em] align-bottom"><span data-cs-word className="inline-block">{word}</span></span>{index < words.length - 1 ? " " : null}</Fragment>);
}

