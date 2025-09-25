import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import authServices from '@/app/services/auth-service';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        identifier: { label: 'Identifier', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const result = await authServices.login({
            identifier: credentials?.identifier ?? '',
            password: credentials?.password ?? '',
          });

          if (result.status === 200) {
            return {
              id: 'user',
              token: result.data.data,
            };
          }
          return null;
        } catch (error) {
          return null;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },
  pages: {
    signIn: '/login', // Optional: custom login page
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
