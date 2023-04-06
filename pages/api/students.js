import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const params = req.query
    const { self, search } = params

    const response = await prisma.user.findMany({
        where: {
            uni: search
        }
    })

    return res.status(200).json(response)
}