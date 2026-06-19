import { setRequestLocale } from 'next-intl/server';
import { HomeScreen } from '@/components/screens/HomeScreen';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeScreen />;
}
