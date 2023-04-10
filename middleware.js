import { withAuth } from 'next-auth/middleware'

console.log(process.env.NEXTAUTH_SECRET)

export default withAuth({
    callbacks: {
        authorized: (p) => {
          console.log(Object.keys(p))
          console.log("Authorized callback, token: ", p.token);
          return !!p.token;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export const config = { 
    matcher: ['/','/onboarding', '/explanation', '/match_list', '/list', '/profile/:path*']
}