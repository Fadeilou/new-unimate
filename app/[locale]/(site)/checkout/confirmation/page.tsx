import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ConfirmationScreen } from '@/components/screens/ConfirmationScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'success' });
  return { title: t('title') };
}

export default async function ConfirmationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <ConfirmationScreen />
    </Suspense>
  );
}
