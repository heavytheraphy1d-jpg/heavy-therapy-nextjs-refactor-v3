import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user as { id?: string; email?: string | null; role?: string } | undefined;
}

export async function requireAdminSession() {
  const user = await getCurrentUser();
  const role = user?.role;
  return {
    ok: role === 'admin' || role === 'superadmin',
    userId: user?.id,
    role
  };
}

export async function requireUserSession() {
  const user = await getCurrentUser();
  return { ok: Boolean(user?.id), userId: user?.id, role: user?.role };
}
