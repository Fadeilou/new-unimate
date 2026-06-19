import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SimulateurScreen } from '@/components/screens/SimulateurScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'simulator' });
  return { title: t('title') };
}

export default async function SimulateurPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SimulateurScreen />;
}
