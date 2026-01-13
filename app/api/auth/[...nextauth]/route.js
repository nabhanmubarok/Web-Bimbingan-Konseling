import { getUserByEmail } from "@/lib/action"
import { compare } from "bcryptjs"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, user, trigger, session }) {
            if (trigger === "update" && session?.name) {
                token.name = session.name;
            }
            
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id;
                session.user.name = token.name;
                session.user.role = token.role;
            }
            
            const dbUser = await getUserByEmail(session.user.email);
            if (dbUser) {
                session.user.name = dbUser.username;
                session.user.id = dbUser.id;
            }
            
            return session;
        },
    },
    providers: [
        CredentialsProvider({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }
                
                const user = await getUserByEmail(credentials.email);
                if (!user) return null;

                const isValid = await compare(credentials.password, user.password);
                if (!isValid) return null;

                return {
                    id: user.id,
                    name: user.username,
                    email: user.email,
                    role: user.role
                };
            }
        })
    ]
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };