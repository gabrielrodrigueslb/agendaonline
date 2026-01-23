import { AppSidebar } from '@/components/app-sidebar';
import { SiteHeader } from '@/components/site-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 50)',
          '--header-height': 'calc(var(--spacing) * 12)',
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>

    /*  <div className="min-h-screen w-screen flex bg-background">
          <Sidebar/>

          <main className="mx-auto w-full flex-1 px-4 py-6">
            <div className="rounded-2xl border border-border/60 bg-background/70 p-4 shadow-sm backdrop-blur md:p-6">
              
            </div>
          </main> </div> */
  );
}
