import prisma from '../../lib/prisma';

export default async function handle(req, res) {
    const {id} = req.body

    const profile = await prisma.profilePhoto.findFirst({
        where: {
            userId:id,
            active:true
        },
        select: {
            key: true,
        }
    })

    if (profile.key) {
        return res.json({
            status: 'ok',
            data: `${process.env.S3_BUCKET_LINK}${profile.key}`,
        })
    } else {
        return res.json({
            status: 'ok',
            data: '',
        })
    }
}

