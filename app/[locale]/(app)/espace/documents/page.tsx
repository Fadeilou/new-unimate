import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { DocumentsScreen } from '@/components/screens/DocumentsScreen';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'documents' });
  return { title: t('title') };
}

export default async function DocumentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense>
      <DocumentsScreen />
    </Suspense>
  );
}
