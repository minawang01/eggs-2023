import prisma from "../../../lib/prisma"
import jwt from "jsonwebtoken"
import { transporter } from "../../../lib/nodemailer";
import { deployedURL } from "../../../lib/constants";

export default async function handle(req, res) {
    const token = req.query.token
    try {
        const {user} = jwt.verify(token, process.env.EMAIL_SECRET)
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
                }
            })

            let notify = await prisma.notifications.findMany( {
                where: {
                    followeeUni: user
                },
                select: {
                    follower: {
                        select: {
                            uni: true,
                            email: true
                        } 
                    }
                }
            } )
            console.log(notify)

            const link = `${deployedURL}/profile/${user}`

            if (notify.length > 0) {
                for (let e in notify) {
                    await transporter.sendMail({
                        from: process.env.SMTP_USER,
                        to: notify[e].follower.email,
                        subject: `Someone you like just joined the scramble`,
                        html: `<p>${notify[e].follower.uni}, a senior you may be interested in just made an account!</p><br>
                            <p>Follow this link to view their profile! </p><br>
                            <p><strong>Link: </strong> ${link}</p><br>
                        `
                        });
                }

            }
        } 
        return res.redirect('/auth/signin')
    } catch(err) {
        console.log(err)
    }
}