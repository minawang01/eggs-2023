import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {id, data} = req.body
    try {
        let updated_user = await prisma.user.update({
            where: {
                id: id,
            },
            data: data
        })
        res.status(200).json(updated_user)
    } catch(err) {
    res.status(400).json()
    }
}
  