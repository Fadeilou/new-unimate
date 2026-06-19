import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SponsorScreen } from '@/components/screens/SponsorScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'sponsor' });
  return { title: t('title') };
}

export default async function SponsorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <SponsorScreen />
    </Suspense>
  );
}
