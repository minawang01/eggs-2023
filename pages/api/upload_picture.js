import prisma from '../../lib/prisma'

export default async function handle(req, res) {  
    const { id, new_key } = req.body
    try {
        await prisma.profilePhoto.updateMany({
            where: {
                userId: id,
                active: true,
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