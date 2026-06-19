import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { CheckoutScreen } from '@/components/screens/CheckoutScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'checkout' });
  return { title: t('title') };
}

export default async function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <CheckoutScreen />
    </Suspense>
  );
}
