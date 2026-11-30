import { DEMO } from '../../lib/demo'
import { transporter } from '../../lib/nodemailer'
import { deployedURL } from '../../lib/constants';
import prisma from '../../lib/prisma';


export default async function handler (req, res) {
    if (DEMO) {
        return res.status(200).json({message: "Invites are turned off in the demo."})
    }

    let { uni, email, message } = req.body
    let invitee = email.split('@')[0]

    try {
        const user_count = await prisma.user.count( {
            where: {
                uni: invitee
            }
        } )
        if (user_count > 0) {
            return res.status(200).json({message: "This user has already created an account"})
        }

        let invite_count = await prisma.invites.count( {
            where: {
                inviteeUni: invitee
            }
        } )
        if ( invite_count > 0) {
            return res.status(200).json({message: "Invite sent!"})
        }

        const link = `${deployedURL}/auth/signup`
        let text = ''

        if (message) {
            text = `<p>${invitee}, you've been invited to join Senior Scramble! And your mysterious admirer has included a personal message for you as well ;)</p>
            <p>Message: ${message}</p>
            <p>Create an account by clicking the link below!</p>
            <p><strong>Link: </strong> ${link}</p><br>
            `
        } else {
            text =  `<p>${invitee}, you've been invited to join Senior Scramble!</p>
            <p>Create an account by clicking the link below! </p>
            <p><strong>Link: </strong> ${link}</p><br>
            `
        }

        const mail = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: `Hey, ${invitee}, someone wants to scramble you ;)`,
            html: text
        });

        const invite = await prisma.invites.create( {
            data: {
                inviterUni: uni,
                inviteeUni: invitee,
                message: message
            }
        } )

        // make sure this isn't being created more than once
        const notif_count = await prisma.notifications.count( {
            where: {
                followerUni: uni,
                followeeUni: invitee
            }
        } )
        if (notif_count == 0) {
            await prisma.notifications.create( {
                data: {
                    followerUni: uni,
                    followeeUni: invitee
                }
            } )
        }

        return res.status(200).json({message: "Invite sent!"});
    } catch(err) {
        console.log(err)
        return res.status(500).json({error: "Unable to invite this user. Please try again another time."})
    }
}