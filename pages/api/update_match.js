import prisma from '../../lib/prisma'

export default async function handle(req, res) {
    const {id, send_anyways} = req.body
    console.log(send_anyways)

    let update = null

    try {
        update = await prisma.matches.update( {
            where: {
                id: id
            },
            data: {
                send_anyways: send_anyways
            }
        } )

        console.log(update)

    } catch(err) {
        console.log(err)
        return res.status(400)
    }
    return res.status(200).json(update)
}