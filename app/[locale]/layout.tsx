import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { jakarta } from '@/lib/font';
import { routing, type Locale } from '@/lib/i18n/routing';
import { CurrencyProvider } from '@/components/providers/CurrencyProvider';
import { AuthProvider } from '@/components/providers/AuthProvider';
import '@/styles/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = `${t('siteName')} — ${t('tagline')}`;
  const description =
    "École certifiée GTEC + logement vérifié à Accra, dans ton budget. Paiement sécurisé, caution en séquestre, garantie remboursement visa, accueil à l'aéroport.";
  return {
    metadataBase: new URL('https://unimate.example'),
    title: { default: title, template: `%s · ${t('siteName')}` },
    description,
    applicationName: t('siteName'),
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title,
      description,
      locale,
    },
    icons: { icon: '/assets/logo-u-mark.png' },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={jakarta.variable}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>
            <CurrencyProvider>{children}</CurrencyProvider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
