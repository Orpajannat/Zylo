import Link from "next/link";
import Image from "next/image";
import { categoryLabel, formatDate } from "./blogData";
import { Arrow } from "./BlogUI";

export default function ArticleCard({ article, displayClass }) {
  return (
    <article data-bl-card data-article={article.key} aria-labelledby={`article-${article.key}-heading`} className="group relative flex h-full min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-[24px] border border-white/95 bg-white/90 shadow-[0_16px_55px_-35px_rgba(3,105,161,0.25)] backdrop-blur-md transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_-30px_rgba(3,105,161,0.3)] focus-within:ring-2 focus-within:ring-sky-500 focus-within:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden">
        <Image src={article.image} alt="" fill sizes="(min-width: 1600px) 460px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex min-h-11 flex-col justify-between gap-2">
          <p className="text-[9px] leading-relaxed font-semibold tracking-[.08em] text-sky-700 uppercase">{article.categories.map(categoryLabel).join(" · ")}</p>
          <time dateTime={article.date} className="block text-[11px] leading-4 text-sky-800/60">{formatDate(article.date)}</time>
        </div>
        <h3 id={`article-${article.key}-heading`} className={`${displayClass} min-h-[3.75em] text-[21px] leading-[1.25] font-medium tracking-[-.025em]`}>
          <Link href={article.href} className="block transition-colors after:absolute after:inset-0 after:rounded-[24px] hover:text-sky-600 focus-visible:outline-none motion-reduce:transition-none"><span className="line-clamp-3">{article.title}</span></Link>
        </h3>
        <p className="line-clamp-2 min-h-[3.6em] text-[13px] leading-[1.8] text-sky-950/70">{article.excerpt}</p>
        <div data-article-footer className="mt-auto flex items-center justify-between gap-3 border-t border-sky-100 pt-5 text-[11px] font-semibold text-sky-700" aria-hidden="true"><span>Read the article</span><Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></div>
      </div>
    </article>
  );
}
