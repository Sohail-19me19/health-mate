import { db } from "@/db";
import { createUser, getUserByEmail } from "@/db/controllers";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import NextAuth, { CredentialsSignin, DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { JWT } from "next-auth/jwt";
import { Role } from "@prisma/client";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(db),
  providers: [
    Google,
    Credentials({
      name: "Sign In",
      id: "sign-in",
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "any_@any_mail.com",
          required: true,
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "Password",
          required: true,
        },
      },

      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };
        const user = await getUserByEmail({ email });
        if (!user) throw new CredentialsSignin("Invalid email or password!");
        const isPasswordValid = await bcrypt.compare(password, user.password!);
        if (!isPasswordValid)
          throw new CredentialsSignin("Invalid email or password!");
        return user;
      },
    }),
    Credentials({
      name: "Sign Up",
      id: "sign-up",
      credentials: {
        name: {
          label: "Name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        email: {
          label: "Email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Password",
          required: true,
        },
      },
      async authorize(credentials) {
        const { name, email, password } = credentials as {
          name: string;
          email: string;
          password: string;
        };

        const existingUser = await getUserByEmail({ email });
        if (existingUser)
          throw new CredentialsSignin(
            "This email is already exist, Please try different!"
          );

        const hashPassword = await bcrypt.hash(password, 10);
        const user = await createUser({ email, name, password: hashPassword });
        return user;
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user, account, trigger, session }) => {
      if (account && ["sign-in", "sign-up"].includes(account.provider)) {
        const dbUser = await db.user.findUnique({
          where: { id: user.id },
        });
        token = {
          ...token,
          userId: user.id as string,
          role: dbUser?.role as Role,
          image: user.image as string,
          name: user.name as string,
          email: user.email as string,
        };
      }
      if (trigger === "update" && session?.user) {
        token.image = session.user.image ?? token.image;
        token.name = session.user.name ?? token.name;
        token.email = session.user.email ?? token.email;

        const dbUser = await db.user.findUnique({
          where: { id: user.id },
        });
        token.role = dbUser?.role ?? token.role;
      }

      return token;
    },
    session: ({ session, token }) => {
      session.user = {
        ...session.user,
        id: token.userId,
        role: token.role as Role,
        image: token.image,
        name: token.name,
        email: token.email,
      };
      return session;
    },
  },
  session: { strategy: "jwt" },
});
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: Role;
      image: string;
      name: string;
      email: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId: string;
    role: Role;
    image: string;
    name: string;
    email: string;
  }
}
