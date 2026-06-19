import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ConnexionScreen } from '@/components/screens/ConnexionScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('loginTitle') };
}

export default async function ConnexionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <ConnexionScreen />
    </Suspense>
  );
}
