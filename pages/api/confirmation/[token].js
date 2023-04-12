import prisma from "../../../lib/prisma"
import jwt from "jsonwebtoken"

export default async function handle(req, res) {
    const token = req.query.token
    try {
        const {user} = jwt.verify(token, "IAMOwu4ZIq")
        let profile = await prisma.user.update({
            where: {
                uni: user
            },
        })
        if (profile.status == 'unconfirmed') {
            await prisma.user.update({
                where: {
                    uni: user
                },
                data: {
                    status: 'onboarding',
                    created_date: Date.now()
                }
            })
        } 
        return res.redirect('/auth/signin')
    } catch(err) {
        console.log(err)
    }
}