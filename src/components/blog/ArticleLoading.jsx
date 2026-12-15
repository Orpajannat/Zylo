import Link from "next/link";
import { siteContainerClass } from "@/components/layout/layoutClasses";
import styles from "./ArticlePage.module.css";

export default function ArticleLoading() {
  return (
    <main className={styles.page} aria-busy="true">
      <div className={`${siteContainerClass} ${styles.container}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Journal</Link><span aria-hidden="true">/</span><span>Article</span>
        </nav>
        <header className={styles.header}>
          <p role="status" className={styles.eyebrow}>Loading article…</p>
          <div className={styles.loadingTitle} aria-hidden="true"><span /><span /></div>
          <div className={styles.loadingLead} aria-hidden="true"><span /><span /><span /></div>
          <div className={styles.loadingMeta} aria-hidden="true"><span /><span /></div>
        </header>
        <div className={`${styles.cover} ${styles.loadingCover}`} aria-hidden="true" />
      </div>
    </main>
  );
}
