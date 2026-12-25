import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const USERS = [
  {
    id: '1',
    email: 'user@example.com',
    password: 'user123',
    name: 'Обычный пользователь',
    role: 'user' as const,
  },
  {
    id: '2',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Администратор',
    role: 'admin' as const,
  },
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (raw) => {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        const user = USERS.find(
          (u) =>
            u.email === parsed.data.email &&
            u.password === parsed.data.password,
        );
        if (!user) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: 'user' | 'admin' }).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? '';
        session.user.role = token.role ?? 'user';
      }
      return session;
    },
  },
});