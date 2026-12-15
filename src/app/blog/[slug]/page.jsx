import { Suspense } from "react";
import { notFound } from "next/navigation";
import { articles } from "@/components/blog/blogData";
import { articleContent } from "@/components/blog/articleContent";
import ArticlePage from "@/components/blog/ArticlePage";
import ArticleLoading from "@/components/blog/ArticleLoading";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return {
    title: `${article.title} | Zylo Journal`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<ArticleLoading />}>
      <ArticleDetails params={params} />
    </Suspense>
  );
}

async function ArticleDetails({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  const content = article && Object.hasOwn(articleContent, article.key) ? articleContent[article.key] : null;
  if (!article || !content) notFound();

  return <ArticlePage article={article} content={content} />;
}
