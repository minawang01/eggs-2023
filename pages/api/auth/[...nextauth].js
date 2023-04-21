import NextAuth from "next-auth";
import CredentialsProvider  from "next-auth/providers/credentials";
import prisma from '../../../lib/prisma'
import CryptoJS from "crypto-js";


export const authOptions = {
    secret: process.env.NEXTAUTH_SECRET,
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
                    const bytes  = CryptoJS.AES.decrypt(user.password, process.env.ENCRYPTION_KEY);
                    const password = bytes.toString(CryptoJS.enc.Utf8);
                    if(password == credentials.password) {
                        if(user.status == 'unconfirmed') {
                            throw new Error(JSON.stringify({type: "NotConfirmed", message: "You have not confirmed your account in your email"}))
                        } else {
                            await prisma.user.update({
                                where: {
                                    uni: credentials.uni,
                                },
                                data: {
                                    last_active: new Date()
                                }
                            })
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
        jwt: true,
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