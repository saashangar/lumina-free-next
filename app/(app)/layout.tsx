import { AppShell } from '@/components/composed/app-shell';
import { AuthRequired } from '@/components/composed/auth-required';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthRequired>
      <AppShell>{children}</AppShell>
    </AuthRequired>
  );
}
