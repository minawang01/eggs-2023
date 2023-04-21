import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const { search } = req.query

    let result = await prisma.user.findMany({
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
        select: {
            uni: true
        }
    })
    result = result.map((elem) => elem.uni)

    return res.status(200).json(result)
}