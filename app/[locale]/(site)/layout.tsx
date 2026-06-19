import { SiteHeader } from '@/components/chrome/SiteHeader';
import { SiteFooter } from '@/components/chrome/SiteFooter';

// Public pages + booking tunnel: site header + footer on mobile AND desktop.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)' }}>
      <SiteHeader />
      <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
      <SiteFooter />
    </div>
  );
}
