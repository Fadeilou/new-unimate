import { setRequestLocale, getTranslations } from 'next-intl/server';
import { HousingsListScreen } from '@/components/screens/HousingsListScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'housings' });
  return { title: t('title') };
}

export default async function HousingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HousingsListScreen />;
}
