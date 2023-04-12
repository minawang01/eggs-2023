import prisma from '../../lib/prisma'


export default async function handle(req, res) {
    const {matcher, matchee } = req.body

    try {
        let activeMatches = await prisma.matches.findMany({
            where: {
                matcherUni: match,
                end_date: null
            }
        })
        
        console.log(activeMatches)
        if (activeMatches.length == 10) {
            return res.status(200).json(false)
        }

        const match = await prisma.matches.create({
            data: {
                matcherUni: matcher,
                matcheeUni: matchee,
            }
        })

        return res.status(200).json(match)
    } catch(err) {
        return res.status(400)
    }
}