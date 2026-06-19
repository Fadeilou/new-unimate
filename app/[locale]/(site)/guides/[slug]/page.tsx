import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ArticleDetailScreen } from '@/components/screens/ArticleDetailScreen';
import { ARTICLES, getArticle } from '@/lib/catalog';
import { routing } from '@/lib/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => ARTICLES.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return { title: article ? article.title : 'Guide' };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticleDetailScreen article={article} />;
}
