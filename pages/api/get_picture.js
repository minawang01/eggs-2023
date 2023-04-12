import prisma from '../../lib/prisma';
import NextCors from 'nextjs-cors';

export default async function handle(req, res) {
    await NextCors(req, res, {
        methods: ['GET'],
        origin: '*',
        optionsSuccessStatus: 200,
    })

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

    if (profile && profile.id) {
        return res.json({
            status: 'ok',
            data: `${process.env.S3_BUCKET_LINK}${profile.key}`,
            profile: profile
        })
    } else {
        return res.json({
            status: 'ok',
            data: '',
            profile: profile
        })
    }
    
    
}

