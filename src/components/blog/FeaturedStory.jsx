import Link from "next/link";
import Image from "next/image";
import { articles, categoryLabel, formatDate } from "./blogData";
import { Arrow } from "./BlogUI";

export default function FeaturedStory({ displayClass }) {
  const article = articles[0];
  return <article data-bl-feature aria-labelledby="featured-story-heading" className="mx-auto w-full min-w-0 max-w-[520px]">
    <Link href={article.href} aria-label={`Read ${article.title}`} className="group block overflow-hidden rounded-2xl border border-white bg-white shadow-[0_24px_70px_-40px_#07598570]">
      <div className="flex items-center justify-between gap-3 bg-[#0b293e] px-5 py-4"><p className="flex items-center gap-2 text-[9px] font-semibold tracking-[.13em] text-sky-200 uppercase"><span data-bl-pulse className="size-1.5 shrink-0 rounded-full bg-sky-400" />Latest perspective</p><Arrow className="size-4 shrink-0 -rotate-45 text-sky-200" /></div>
      <div className="relative aspect-[16/9] overflow-hidden"><Image src={article.image} alt="" fill preload sizes="(min-width: 1280px) 520px, (min-width: 1024px) 43vw, (min-width: 640px) 520px, 92vw" className="object-cover" /></div>
      <div className="p-5 sm:p-6"><p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px]"><span className="rounded-md bg-sky-50 px-2.5 py-1 font-medium text-sky-700">{categoryLabel(article.categories[0])}</span><time dateTime={article.date} className="text-slate-500">{formatDate(article.date)}</time></p><h2 id="featured-story-heading" className={`${displayClass} mt-4 text-[clamp(24px,2.25vw,34px)] leading-[1.16] font-medium tracking-[-.035em] text-slate-900`}>{article.title}</h2><div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[11px] font-semibold text-sky-700"><span>Read the story</span><Arrow className="size-4" /></div></div>
    </Link>
  </article>;
}
