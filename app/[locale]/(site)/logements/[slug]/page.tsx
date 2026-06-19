import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { HousingDetailScreen } from '@/components/screens/HousingDetailScreen';
import { HOUSINGS, getHousing } from '@/lib/catalog';
import { routing } from '@/lib/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => HOUSINGS.map((h) => ({ locale, slug: h.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const housing = getHousing(slug);
  return { title: housing ? housing.name : 'Logement' };
}

export default async function HousingPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const housing = getHousing(slug);
  if (!housing) notFound();
  return (
    <Suspense>
      <HousingDetailScreen housing={housing} />
    </Suspense>
  );
}
