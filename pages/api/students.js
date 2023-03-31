import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const params = req.query
    const { self, search } = params

    const response = await prisma.user.findMany({
        where: {
            OR: [
                { uni: {
                    startsWith: search,
                    not: self,
                    mode: 'insensitive'
                }},
                {
                    first_name: {
                        startsWith: search,
                        mode: 'insensitive'
                    }
                }
            ]
        }
    })

    return res.status(200).json(response)
}