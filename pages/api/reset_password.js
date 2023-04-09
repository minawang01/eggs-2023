import prisma from "../../lib/prisma";
import { transporter } from "../../lib/nodemailer";
import { createToken } from "../../lib/util";


export default async function handler (req, res) {
    
    const { uni } = req.body;

    let email;
    try {
        const user = await prisma.user.findUnique({
            where: {
                uni: uni,
            },
            select: {
                email: true
            }
        })
        email = user.email
    } catch(err) {
        return res.status(500).json({message: "This user doesn't exist"})
    }


    const emailToken = createToken(uni)

    //fix

    const link = `http://localhost:3000/api/reset_password/${emailToken}`

    try {
        await transporter.sendMail({
            from: '"Senior Scramble Team" <reset_password@seniorscramble.com>',
            to: email,
            subject: `Reset Password`,
            html: `<p>Reset your password by clicking the link below: </p><br>
                <p><strong>Link </strong> ${link}</p><br>
            `
        });
    } catch (error) {
        return res.status(500).json({ error: error.message || error.toString() });
    }
    
    return res.status(200).json({ error: "" });
}