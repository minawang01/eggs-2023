import { transporter } from '../../lib/nodemailer'
import { createToken } from '../../lib/util'
import { deployedURL } from '../../lib/constants';
import prisma from '../../lib/prisma';


export default async function handler (req, res) {

    const { uni } = req.body

    try {
        const user = await prisma.user.findUnique({
            where: {
                uni: uni,
            }
        })
        const email = user.email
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
        return res.status(500).json({error: "Unable to find a user with these credentials"})
    }

    const emailToken = createToken(uni)
    const link = `${deployedURL}/api/confirmation/${emailToken}`

    try {
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: `Verify your email for Senior Scramble, ${uni} :)`,
            html: `<p>Hi, ${uni}, welcome to Columbia Senior Scramble!</p><br>
                <p>To get started, verify your account by clicking the link below: </p><br>
                <p><strong>Link </strong> ${link}</p><br>
            `
        });
        return res.status(200).json();
    } catch (error) {
        return res.status(500).json({ error: error.message || error.toString() });
    } 
}