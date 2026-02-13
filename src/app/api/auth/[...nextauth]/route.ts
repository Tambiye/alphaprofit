import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🔥 Replace this with DB lookup later
        const user = {
          id: "1",
          email: "test@alphaprofit.co",
          passwordHash: await bcrypt.hash("password123", 10),
        };

        if (!credentials?.email || !credentials?.password) return null;

        const emailOk = credentials.email === user.email;
        const passOk = await bcrypt.compare(credentials.password, user.passwordHash);

        if (!emailOk || !passOk) return null;

        return { id: user.id, email: user.email };
      },
    }),
  ],

  session: { strategy: "jwt" },

  pages: { signIn: "/login" },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
