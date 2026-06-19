import { setRequestLocale, getTranslations } from 'next-intl/server';
import { KitchenSinkScreen } from '@/components/screens/KitchenSinkScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'kitchensink' });
  return { title: t('title') };
}

export default async function KitchenSinkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <KitchenSinkScreen />;
}
