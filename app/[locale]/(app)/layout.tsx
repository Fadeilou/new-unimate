import { SiteHeader } from '@/components/chrome/SiteHeader';
import { SiteFooter } from '@/components/chrome/SiteFooter';
import { AppSidebar } from '@/components/chrome/AppSidebar';
import { RequireAuth } from '@/components/providers/RequireAuth';

// Connected student area: site header + footer, with a sidebar on desktop
// and a stacked horizontal nav on mobile. Gated behind the mock auth.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)' }}>
      <SiteHeader />
      <RequireAuth>
        <div className="um-app-body">
          <AppSidebar />
          <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
        </div>
      </RequireAuth>
      <SiteFooter />
    </div>
  );
}
