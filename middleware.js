export {withAuth } from 'next-auth/middleware'

export default withAuth({
  secret: process.env.SECRET,
});

export const config = { 
    matcher: ['/', '/onboarding', '/explanation', '/match_list', '/list', '/profile/:path*']
}