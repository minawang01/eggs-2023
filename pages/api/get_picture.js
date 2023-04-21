import prisma from '../../lib/prisma';

export default async function handle(req, res) {
    const {id} = req.body

    try {
        const profile = await prisma.user.findUnique({
            where: {
                id:id,
            },
            select: {
                photo: true,
            }
        })

        if (profile.photo) {
            return res.json({
                status: 'ok',
                data: `${process.env.S3_BUCKET_LINK}${profile.photo}`,
            })
        }
    } catch (err) {
        return res.json({
            status: 'ok',
            data: '',
        })
    }
}

