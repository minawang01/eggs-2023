import prisma from '../../lib/prisma'

export default async function handle(req, res) {  
    const { id, new_key } = req.body
    console.log(id)
    console.log(new_key)
    try {
        const user = await prisma.user.findUnique( {
            where: {
                id: id
            }
        } )
        const oldPhoto = await prisma.profilePhoto.updateMany({
            where: {
                user: {connect: {id: user.id}},
                active: true,
            },
            data: {
                active: false
            }
        })
        console.log(oldPhoto)
        const newPhoto = await prisma.profilePhoto.create( {
            data: {
                user: {connect: {id: user.id}},
                key: new_key,
            }
        })
        console.log(newPhoto)
        return res.status(200).json(newPhoto)
    } catch(err) {
        console.log(err)
        return res.status(400).json()
    }
}