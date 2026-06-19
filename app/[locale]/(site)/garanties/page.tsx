import { setRequestLocale, getTranslations } from 'next-intl/server';
import { GarantiesScreen } from '@/components/screens/GarantiesScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guarantees' });
  return { title: t('title') };
}

export default async function GarantiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GarantiesScreen />;
}
