import prisma from '../../lib/prisma'

export default async function handle(req, res) {  
    const { id, new_key } = req.body
    try {
        const newPhoto = await prisma.user.update({
            where: {
                userId: id,
            },
            data: {
                photo: new_key
            }
        })

        return res.status(200).json(newPhoto)
    } catch(err) {
        console.log(err)
        return res.status(400).json()
    }
}