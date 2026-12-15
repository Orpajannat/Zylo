import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { articles, categoryLabel, formatDate } from "./blogData";
import ArticleCard from "./ArticleCard";
import { siteContainerClass } from "@/components/layout/layoutClasses";
import { Arrow } from "./BlogUI";
import styles from "./ArticlePage.module.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--article-display" });
const body = Inter({ subsets: ["latin"], variable: "--article-body" });

export default function ArticlePage({ article, content }) {
  const readingText = [article.excerpt, content.takeaway, ...content.sections.flatMap((section) => [section.title, ...section.paragraphs, ...(section.bullets || []), ...(section.comparison?.rows.flat() || [])])].join(" ");
  const readingMinutes = Math.max(1, Math.ceil(readingText.split(/\s+/).length / 200));
  const related = articles
    .filter((item) => item.key !== article.key)
    .sort((a, b) => Number(b.categories.some((category) => article.categories.includes(category))) - Number(a.categories.some((category) => article.categories.includes(category))))
    .slice(0, 3);

  return (
    <main className={`${styles.page} ${display.variable} ${body.variable}`}>
      <div className={`${siteContainerClass} ${styles.container}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Journal</Link><span aria-hidden="true">/</span><span aria-current="page">Article</span>
        </nav>

        <article aria-labelledby="article-title">
          <header className={styles.header}>
            <div className={styles.categories}>{article.categories.map((category) => <Link key={category} href="/blog#article-library">{categoryLabel(category)}</Link>)}</div>
            <h1 id="article-title">{article.title}</h1>
            <p className={styles.lead}>{article.excerpt}</p>
            <div className={styles.meta}>
              <div className={styles.byline}><span className={styles.journalMark} aria-hidden="true">z.</span><span>The Zylo journal</span></div>
              <div className={styles.publication}><time dateTime={article.date}>{formatDate(article.date)}</time><span className={styles.metaDot} aria-hidden="true" /><span>{readingMinutes} min read</span></div>
              <Link href="/blog#article-library" className={styles.backLink}>All articles <Arrow className="size-4" /></Link>
            </div>
          </header>

          <div className={styles.cover}><Image src={article.image} alt={`Illustration for ${article.title}`} fill sizes="(min-width: 1536px) 1504px, (min-width: 1280px) 1248px, (min-width: 1024px) 992px, (min-width: 768px) 736px, (min-width: 640px) 608px, calc(100vw - 32px)" loading="eager" className={styles.coverImage} /></div>

          <div className={styles.readingLayout}>
            <aside className={styles.sidebar} aria-label="Article navigation">
              <nav aria-labelledby="article-contents-title" className={styles.contents}>
                <p id="article-contents-title">On this page</p>
                <ol>{content.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>)}</ol>
                <Link href="/blog" className={styles.contentsBack}><Arrow className="size-4" /> Back to the journal</Link>
              </nav>
            </aside>

            <div className={styles.articleBody}>
              <div className={styles.takeaway}><p>The key idea</p><p>{content.takeaway}</p></div>
              {content.sections.map((section, index) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className={styles.articleSection}>
                  <p className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")} <span /></p>
                  <h2 id={`${section.id}-title`}>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.comparison && <div className={styles.tableWrap} role="region" tabIndex={0} aria-label={`${section.title} comparison table`}><table><caption className={styles.srOnly}>{section.title}</caption><thead><tr>{section.comparison.headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead><tbody>{section.comparison.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>}
                  {section.bullets && <ul className={styles.actionList}>{section.bullets.map((bullet) => <li key={bullet}><span aria-hidden="true">✓</span><span>{bullet}</span></li>)}</ul>}
                </section>
              ))}
              <div className={styles.articleEnd}><span aria-hidden="true">✳</span><p>A clearer picture starts with the right questions.</p><Link href="/blog">Keep exploring <Arrow className="size-4" /></Link></div>
            </div>
          </div>
        </article>

        <section className={styles.nextStep} aria-labelledby="article-next-step">
          <div><p className={styles.eyebrow}>From insight to action</p><h2 id="article-next-step">What could this mean<br />for <span>your business?</span></h2></div>
          <div><p>Bring your questions. Let’s explore how connected data and the right technology can help your team move forward.</p><Link href="/contact#contact-form">Talk to our team <Arrow className="size-4" /></Link></div>
        </section>

        <section className={styles.related} aria-labelledby="related-articles-heading">
          <div className={styles.relatedHeader}><div><p className={styles.eyebrow}>Keep your curiosity going</p><h2 id="related-articles-heading">Your next read.</h2></div><Link href="/blog#article-library">Explore all articles <Arrow className="size-4" /></Link></div>
          <div className={styles.relatedGrid}>{related.map((item) => <ArticleCard key={item.key} article={item} displayClass={styles.display} />)}</div>
        </section>
      </div>
    </main>
  );
}
