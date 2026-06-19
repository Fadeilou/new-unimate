import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { SchoolDetailScreen } from '@/components/screens/SchoolDetailScreen';
import { SCHOOLS, getSchool } from '@/lib/catalog';
import { routing } from '@/lib/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => SCHOOLS.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchool(slug);
  return { title: school ? school.name : 'École' };
}

export default async function SchoolPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const school = getSchool(slug);
  if (!school) notFound();
  return (
    <Suspense>
      <SchoolDetailScreen school={school} />
    </Suspense>
  );
}
