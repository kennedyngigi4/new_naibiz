import NextAuth, { JWT } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({

    trustHost: true,

    secret: process.env.AUTH_SECRET,

    pages: {
        signIn: "/auth/login",
    },

    providers: [

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),

        Credentials({
            credentials: {
                email: {},
                password: {},
            },

            async authorize(credentials, request) {
                const res = await fetch(`${process.env.APIURL}/account/login/`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(credentials),
                });
                const user = await res.json();

                

                if(user.success){
                    return user;
                }
                return null;
            },
        })
    ],

    session: {
        strategy: "jwt",
    },


    callbacks: {

        async signIn({ account }) {
            if (account?.provider === "google" && account.id_token) {
                const res = await fetch(`${process.env.APIURL}/account/google-login/`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token: account.id_token }),
                });

                const data = await res.json();

                if (res.ok && data.access) {
                    (account as any).apiData = data;
                    return true;
                } else {
                    // ❌ Block login with a known reason
                    throw new Error("unregistered");
                }
            }

            return true; // credentials login path etc.
        },


        async jwt({ token, user, account }) {


            // credentials
            if (account && user) {
                token.accessToken = user?.access;
                token.id = user?.id;
                token.name = user?.fullname ?? undefined;
                token.role = user?.role;
            }


            // Google signin
            if(account?.provider === "google" && (account as any).apiData){
                const data = (account as any).apiData;
                token.accessToken = data?.access;
                token.id = data?.id;
                token.name = data?.fullname ?? undefined;
                token.role = data?.role;
            }


            return token;
        },
        async session({ session, token }) {
            const t = token as JWT;
            session.accessToken = t?.accessToken as string;
            session.user.id = t?.id as string;
            session.user.name = token?.name ?? undefined;
            session.user.role = token?.role as string;
            return session;
        },
    },

    

})