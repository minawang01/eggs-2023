import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {id} = req.body

    try {
        const update = await prisma.matches.update( {
            where: {
                id: id
            },
            data: {
                end_date: new Date()
            }
        })
        return res.status(200).json()
    } catch(err) {
        console.log(err)
        return res.status(400).json()
    }
}