import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ReviewsScreen } from '@/components/screens/ReviewsScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'reviews' });
  return { title: t('title') };
}

export default async function AvisPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ReviewsScreen />;
}
