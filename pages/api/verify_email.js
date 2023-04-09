import { transporter } from '../../lib/nodemailer'
import { createToken } from '../../lib/util'
import { deployedURL } from '../../lib/constants';


export default async function handler (req, res) {

    const { uni, email } = req.body;

    const emailToken = createToken(uni)
    //fix
    const link = `${deployedURL}/api/confirmation/${emailToken}`

  

    try {
        await transporter.sendMail({
            from: '"Senior Scramble Team" <team@seniorscramble.com>',
            to: email,
            subject: `Verify your email for Senior Scramble, ${uni} :)`,
            html: `<p>Hi, ${uni}, welcome to Columbia Senior Scramble!</p><br>
                <p>To get started, verify your account by clicking the link below: </p><br>
                <p><strong>Link </strong> ${link}</p><br>
            `
        });
    } catch (error) {
        return res.status(500).json({ error: error.message || error.toString() });
    }
    return res.status(200).json({ error: "" });
}