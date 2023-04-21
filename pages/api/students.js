import prisma from '../../lib/prisma'
import { profilePillSelectConfig } from '../../lib/constants'

export default async function handle(req, res) {
    const { search, page } = req.query

    let result = await prisma.user.findMany({
        skip: (page-1)*50,
        take: 50,
        where: {
          OR: [
            { 
              status: 'active',
              uni: {
                startsWith: search,
                mode: 'insensitive',
              }
             },
            { 
              status: 'onboarding',
              uni: {
                startsWith: search,
                mode: 'insensitive',
              }
            },
          ]
        },
        orderBy: {
          last_active: 'desc',
        },
        select: profilePillSelectConfig
    })

    result = result.map((elem, index) => {
      if (elem.photo) {
        elem.url = `${process.env.S3_BUCKET_LINK}${elem.photo}`
      }
      delete elem.photo
      return elem
    })

    return res.status(200).json(result)
}