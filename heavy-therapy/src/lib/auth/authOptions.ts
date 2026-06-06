import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/db/prisma';
import { verifyPassword } from '@/lib/auth/password';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: { strategy: 'jwt' },
  providers: [
    GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID || '', clientSecret: process.env.GOOGLE_CLIENT_SECRET || '' }),
    CredentialsProvider({
      name: 'Email',
      credentials: { email: { label:'Email', type:'email' }, password: { label:'Password', type:'password' } },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email }, include: { role: true } });
        if (!user?.passwordHash) return null;
        const ok = await verifyPassword(credentials.password, user.passwordHash);
        if (!ok) return null;
        return { id:user.id, name:user.name, email:user.email, role:user.role?.name ?? 'user' } as any;
      }
    })
  ],
  events: {
    async createUser({ user }) {
      const role = await prisma.role.upsert({ where: { name: 'user' }, update: {}, create: { name: 'user' } });
      if (user.email) await prisma.user.update({ where: { email: user.email }, data: { roleId: role.id } });
    }
  },
  callbacks: {
    async jwt({ token, user }) { if (user) token.role = (user as any).role || token.role || 'user'; return token; },
    async session({ session, token }) { (session.user as any).id = token.sub; (session.user as any).role = token.role || 'user'; return session; }
  },
  pages: { signIn: '/auth/login' }
};
