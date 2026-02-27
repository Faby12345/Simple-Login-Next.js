import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/db/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

// DTO contract for cred payload
const LoginSchema = z.object({
    email: z.string().email(), password: z.string().min(6)
});

/**
 * handlers: for GET / POST endpoints
 * signIn / signOut : the serverside functions you call inside server actions
 * auth: the function you "await" in server components to get the current user session*/
export const {handlers, signIn, signOut, auth} = NextAuth({
    session: {strategy: "jwt"},
    pages: {
        signIn: '/login',
    },
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: {label: "Email", type: "text", placeholder: "Email"},
                password: {label: "Password", type: "password", placeholder: "Password"},
            },
            async authorize(credentials) {
                // Validate input (Zod)
                const parsed = LoginSchema.safeParse(credentials);
                if (!parsed.success) return null;

                //fetch user and hash
                const { email, password } = parsed.data;
                const user = await prisma.user.findUnique({where: {email}});
                if (!user || !user.passwordHash) return null;

                // 2. Verify password
                const passwordsMatch = await bcrypt.compare(password, user.passwordHash);
                if (!passwordsMatch) return null;

                // 3. Return DTO
                return { id: user.id, email: user.email };

            }
        })
    ],
    callbacks: {
        async jwt({token, user}) {
            if (user) token.sub = user.id;
            return token;
        },
        async session({ session, token}){
            if (token.sub && session.user){
                session.user.id = token.sub
            }
            return session;
        }
    }
})