import prisma from '../../lib/prisma'
import { profilePillSelectConfig } from '../../lib/constants'

export default async function handle(req, res) {
    const { search } = req.query

    const response = await prisma.user.findMany({
        where: {
          OR: [
            { 
              status: 'active',
              uni: {
                startsWith: search
              }
             },
            { 
              status: 'onboarding',
              uni: {
                startsWith: search
              }
            },
          ]
        },
        orderBy: {
          created_date: 'desc'
        },
        select: profilePillSelectConfig
    })

    return res.status(200).json(response)
}