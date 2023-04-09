import { withAuth } from 'next-auth/middleware'

console.log(process.env.NEXTAUTH_SECRET)

export default withAuth({
    callbacks: {
        authorized: ({ token }) => {
          console.log("Authorized callback, token: ", token);
          return !!token;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export const config = { 
    matcher: ['/', '/onboarding', '/explanation', '/match_list', '/list', '/profile/:path*']
}