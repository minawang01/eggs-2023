import prisma from "../../../lib/prisma"

export default async function handle(req, res) {
    const uni = req.query.token
    try {
        const user = await prisma.user.findUnique({
            where: {
                uni: uni
            }
        })
        if (user.status == 'onboarding') {
            return res.redirect('/onboarding')
        } else {
            return res.redirect('/')
        }
    } catch(err) {
        console.log(err)
        return res.json(401)
    }
}