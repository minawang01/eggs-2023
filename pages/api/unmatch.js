import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {id} = req.body

    console.log(id)

    try {
        await prisma.matches.update( {
            where: {
                id: id
            },
            data: {
                end_date: new Date()
            }
        })
    } catch(err) {
        console.log(err)
        return res.status(400)
    }
    return res.status(200)
}