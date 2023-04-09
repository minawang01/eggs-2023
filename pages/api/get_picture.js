import prisma from '../../lib/prisma';
import { makeGetFileParams, s3 } from './s3';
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
        orderBy: {
            created_dt: 'desc'
        },
        select: {
            key: true,
        }
    })

    console.log(profile)

    if (profile) {
        const params = makeGetFileParams(profile?.key)
        const signedURL = s3.getSignedUrl('getObject', params)
        return res.json({
            status: 'ok',
            data: signedURL
        })
    } else {
        return res.json({
            status: 'ok',
            data: ''
        })
    }
    
    
}

