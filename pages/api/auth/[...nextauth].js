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
        signOut: '/auth/signIn'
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
        },
    },
    // fix
    secret: "tIGzGoy3pWzN74Qx960Qwn9WrNfX7M0oSS9WSh35JrA",
}

export default NextAuth(authOptions)