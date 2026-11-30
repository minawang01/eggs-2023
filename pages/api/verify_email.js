import { DEMO } from '../../lib/demo'
import { transporter } from '../../lib/nodemailer'
import { createToken } from '../../lib/util'
import { deployedURL } from '../../lib/constants';
import prisma from '../../lib/prisma';


export default async function handler (req, res) {
    if (DEMO) {
        return res.status(200).json({message: "Confirmation emails are turned off in the demo."})
    }

    let { uni, email } = req.body
    uni = uni.toLowerCase()
    email = email.toLowerCase()

    try {
        const user = await prisma.user.findUnique({
            where: {
                uni: uni,
            }
        })
        if(user.email != email ) {
            return res.status(500).json({error: "Unable to find a user with this email"})
        }

        const emailToken = createToken(uni)
        const link = `${deployedURL}/api/confirmation/${emailToken}`

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: user.email,
            subject: `Verify your email for Senior Scramble, ${uni} :)`,
            html: `<p>Hi, ${uni}, welcome to Columbia Senior Scramble!</p><br>
                <p>To get started, verify your account by clicking the link below: </p><br>
                <p><strong>Link </strong> ${link}</p><br>
            `
        });
        return res.status(200).json();
    } catch(err) {
        console.log(err)
        return res.status(500).json({error: "Unable to find a user with this UNI"})
    }
}