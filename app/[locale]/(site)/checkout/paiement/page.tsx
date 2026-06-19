import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { PaymentScreen } from '@/components/screens/PaymentScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'payment' });
  return { title: t('title') };
}

export default async function PaymentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <PaymentScreen />
    </Suspense>
  );
}
