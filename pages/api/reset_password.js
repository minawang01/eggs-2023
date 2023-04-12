import prisma from "../../lib/prisma";
import { transporter } from "../../lib/nodemailer";
import { createToken } from "../../lib/util";
import { deployedURL } from "../../lib/constants";


export default async function handler (req, res) {
    
    const { uni } = req.body;

    let email;
    try {
        const user = await prisma.user.findUnique({
            where: {
                uni: uni.toLowerCase(),
            },
            select: {
                email: true
            }
        })
        email = user.email
    } catch(err) {
        return res.status(500).json({error: "This user doesn't exist"})
    }


    const emailToken = createToken(uni.toLowerCase())

    const link = `${deployedURL}/api/reset_password/${emailToken}`

    try {
        await transporter.sendMail({
            from: '"Senior Scramble Team" <reset_password@seniorscramble.com>',
            to: email,
            subject: `Reset Password`,
            html: `<p>Reset your password by clicking the link below: </p><br>
                <p><strong>Link </strong> ${link}</p><br>
            `
        });
        return res.status(200).json({ error: "" });
    } catch (error) {
        return res.status(500).json({ error: error.message || error.toString() });
    }
}