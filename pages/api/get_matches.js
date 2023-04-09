import prisma from "../../lib/prisma"

export default async function handle(req, res) {
    const { uni } = req.body

    try {
        const scrambles = await prisma.matches.findMany({
            where: {
            matcherUni: uni,
            end_date: null 
            },
        })

        const scramble_list = []
        const notify_list = []
        for (let s in scrambles) {
            scramble_list.push(scrambles[s].matcheeUni)
            if (scrambles[s].send_anyways) {
            notify_list.push(scrambles[s].matcheeUni)
            }
        }
        return res.status(200).json({scrambles: scramble_list, notify: notify_list} )
    } catch(err) {
        return res.status(500)
    }

}