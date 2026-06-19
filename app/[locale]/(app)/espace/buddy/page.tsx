import { setRequestLocale, getTranslations } from 'next-intl/server';
import { BuddyScreen } from '@/components/screens/BuddyScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'buddy' });
  return { title: t('name') };
}

export default async function BuddyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BuddyScreen />;
}
