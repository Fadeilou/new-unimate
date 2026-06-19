import { redirect } from '@/lib/i18n/routing';

export default async function PanierPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: '/inscription', locale });
}
