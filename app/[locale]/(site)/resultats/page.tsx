import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ResultsScreen } from '@/components/screens/ResultsScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'results' });
  return { title: t('title') };
}

export default async function ResultatsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <ResultsScreen />
    </Suspense>
  );
}
