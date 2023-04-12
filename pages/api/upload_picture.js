import prisma from '../../lib/prisma'

export default async function handle(req, res) {  
    const { id, old_key, new_key } = req.body
    try {
        const oldPhoto = await prisma.profilePhoto.update({
            where: {
                userId: id,
                key: old_key
            },
            data: {
                active: false
            }
        })
        const newPhoto = await prisma.profilePhoto.create( {
            data: {
                userId: id,
                key: new_key,
            }
        })
        return res.status(200).json(newPhoto)
    } catch(err) {
        console.log(err)
        return res.status(400).json()
    }
}