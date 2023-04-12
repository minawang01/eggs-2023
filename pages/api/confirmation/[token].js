import prisma from "../../../lib/prisma"
import jwt from "jsonwebtoken"
require('dotenv').config()

export default async function handle(req, res) {
    const token = req.query.token
    try {
        const {user} = jwt.verify(token,process.env.EMAIL_SECRET)
        let profile = await prisma.user.findUnique({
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