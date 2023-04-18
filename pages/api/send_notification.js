import prisma from '../../lib/prisma';


export default async function handler (req, res) {

    let { follower, followee } = req.body

    try {
        // make sure this isn't being created more than once
        const notif_count = await prisma.notifications.count( {
            where: {
                followerUni: follower,
                followeeUni: followee
            }
        } )

        console.log(notif_count)
        if (notif_count == 0) {
            const notification = await prisma.notifications.create( {
                data: {
                    followerUni: follower,
                    followeeUni: followee
                }
            } )
        }
        return res.status(200).json({message: "Notification set! You will be notified when this senior creates an account :)"});       
    } catch(err) {
        console.log(err)
        return res.status(500).json({error: "Unable to set this notification. Please try again another time."})
    }
}