import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SchoolsListScreen } from '@/components/screens/SchoolsListScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'schools' });
  return { title: t('title') };
}

export default async function SchoolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SchoolsListScreen />;
}
