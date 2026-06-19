import { setRequestLocale, getTranslations } from 'next-intl/server';
import { PickupScreen } from '@/components/screens/PickupScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pickup' });
  return { title: t('title') };
}

export default async function PickupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PickupScreen />;
}
