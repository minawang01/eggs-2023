import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    if(req.method == 'GET') {

    } else {
        const {matcher: matcherId, matchee: matcheeId} = req.body

        const matcher = await prisma.user.findUnique({ where: { id: matcherId }})
        const matchee = await prisma.user.findUnique({ where: { id: matcheeId }})

        
    }
}