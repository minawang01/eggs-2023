import NextAuth from "next-auth";
import CredentialsProvider  from "next-auth/providers/credentials";
import prisma from '../../../lib/prisma'
import { signIn } from "next-auth/react";


export const authOptions = {
    secret: process.env.NEXTAUTH_SECRET,//"oj53UuSPRm4Zl7KB9e8eIQ0hygFKvdPm7bIlk23oTv4=", //"tIGzGoy3pWzN74Qx960Qwn9WrNfX7M0oSS9WSh35JrA", process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: 'Credentials',

            credentials: {
                uni: { label: "UNI", type: 'text', placeholder: 'abc1234'},
                password: { label: "Password", type: "password"}
            },
            async authorize(credentials, req) {
                let user = await prisma.user.findUnique({
                    where: {
                    uni: credentials.uni,
                    }
                })
                if(user) {
                    if(user.password == credentials.password) {
                        if(user.status == 'unconfirmed') {
                            throw new Error(JSON.stringify({type: "NotConfirmed", message: "You have not confirmed your account in your email"}))
                        } else {
                            return user
                        }
                    } else {
                        throw new Error(JSON.stringify({type: "InvalidPassword", message: "Invalid password"}))
                    }
                } else {
                    throw new Error(JSON.stringify({type:'NoAccount', message: "No account with these credentials exists"}))
                }   
            }
        })
    ],
    pages: {
        signIn: '/auth/signin',
    },
    session: {
        strategy: "jwt",
    },
    jwt: {
        maxAge: 60 * 60 * 24 * 14,
        secret: process.env.NEXTAUTH_SECRET,
    },
    callbacks: {
        async session({session, token}) {
            session.user = token.user
            return session
        },
        async jwt({token, user}) {
            if(user) {
                token.user = user
            }
            return token
        },
    },  
}

export default NextAuth(authOptions)