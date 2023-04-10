import prisma from '../../lib/prisma'
import { profilePillSelectConfig } from '../../lib/constants'

export default async function handle(req, res) {
    const params = req.query
    const { self, search } = params

    const response = await prisma.user.findMany({
        where: {
          status: 'confirmed',
          uni: {
            startsWith: search
          }
        },
        select: profilePillSelectConfig
    })

    return res.status(200).json(response)
}