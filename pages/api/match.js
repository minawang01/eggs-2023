import prisma from '../../lib/prisma'


export default async function handle(req, res) {
    const {matcher, matchee, old_match, send_anyways} = req.body

    let match = null

    try {
        if(old_match) {
            await prisma.matches.update( {
                where: {
                    id: old_match
                },
                data: {
                    end_date: new Date()
                }
            })
        }
        
        match = await prisma.matches.create({
            data: {
                matcherUni: matcher,
                matcheeUni: matchee,
                send_anyways: send_anyways
            }
        })

    } catch(err) {
        console.log(err)
        return res.status(400)
    }

    return res.status(200).json(match)
}