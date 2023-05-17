import prisma from '../../lib/prisma'


export default async function handle(req, res) {
    const {matcher, matchee, send_anyways } = req.body

    try {
        let activeMatches = await prisma.matches.findMany({
            where: {
                matcherUni: matcher,
                end_date: null
            }
        })

        if (activeMatches.length == 10) {
            return res.status(200).json(false)
        }

        const match = await prisma.matches.create({
            data: {
                matcherUni: matcher,
                matcheeUni: matchee,
                send_anyways: send_anyways
            }
        })

        return res.status(200).json(match)
    } catch(err) {
        return res.status(400)
    }
}