import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ParrainageScreen } from '@/components/screens/ParrainageScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'referral' });
  return { title: t('title') };
}

export default async function ParrainagePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ParrainageScreen />;
}
