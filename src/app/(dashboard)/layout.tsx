import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { RoleGuard } from '@/shared/components/role-guard';

function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Header />
        <main className="p-6">
          <RoleGuard allowedRoles={['ROLE_ORGANIZER']}>{children}</RoleGuard>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
