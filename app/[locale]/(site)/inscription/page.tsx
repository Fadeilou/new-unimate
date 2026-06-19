import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { EnrollScreen } from '@/components/screens/EnrollScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'enroll' });
  return { title: t('titleGeneric') };
}

export default async function EnrollPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <EnrollScreen />
    </Suspense>
  );
}
