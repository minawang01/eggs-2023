import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {uni, password} = req.body
    console.log(req.body)

    try {
        const user = await prisma.user.update({
            where: {
                uni: uni
            },
            data: {
                password: password
            }
        })
        return res.json(user)
    } catch(err) {
        console.log(err)
        return res.status(500)
    }    
  }
  