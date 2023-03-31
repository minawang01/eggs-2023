import NextAuth from "next-auth";
import CredentialsProvider  from "next-auth/providers/credentials";
import prisma from '../../../lib/prisma'


export const authOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',

            credentials: {
                uni: { label: "UNI", type: 'text', placeholder: 'abc1234'},
                password: { label: "Password", type: "password"}
            },
            async authorize(credentials, req) {
                let user = await prisma.user.findUniqueOrThrow({
                    where: {
                    uni: credentials.uni,
                    }
                })
                if(user) {
                    if(user.password == credentials.password) {
                        return user
                    } else {
                        throw new Error(JSON.stringify({type: "InvalidPassword", message: "Invalid password for " + credentials.uni}))
                    }
                }   
            }
        })
    ],
    pages: {
        signIn: '/auth/signin'
    },
    session: {
        jwt: true,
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
        }
    },
    debug: true
}

export default NextAuth(authOptions)