import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {id, updates} = req.body
    var data = {}
    for (let key in updates) {
        if (updates[key] && key != 'key') {
            data[key] = updates[key]
        }
    }
    if(data != {}) {
        let updated_user = await prisma.user.update({
            where: {
                id: id,
            },
            data: data
        })
    }

    let user = await prisma.user.findUnique({
        where: {
            id: id
        }
    })

    if(updates.key && updates.key != '') {
        const photo = await prisma.profilePhoto.create({
            data: {
                user: {connect: {id: user.id}},
                key: updates.key,
            }
        })
    }
    
    res.status(200).json()
  }
  