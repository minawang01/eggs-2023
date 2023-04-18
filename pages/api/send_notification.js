import prisma from '../../lib/prisma';


export default async function handler (req, res) {

    let { inviter, invitee } = req.body

    try {
        // make sure this isn't being created more than once
        const notif_count = prisma.notification.count( {
            where: {
                followerUni: invitee,
                followeeUni: invitee
            }
        } )

        console.log(notif_count)
        if (notif_count == 0) {
            const notification = await prisma.notification.create( {
                data: {
                    followerUni: inviter,
                    followeeUni: invitee
                }
            } )
            return res.status(200).json(notification);
        } else {
            return res.status(200).json();
        }        
    } catch(err) {
        console.log(err)
        return res.status(500).json({error: "Unable to set this notification. Please try again another time."})
    }
}