import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SpaceScreen } from '@/components/screens/SpaceScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'space' });
  return { title: t('title') };
}

export default async function EspacePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SpaceScreen />;
}
