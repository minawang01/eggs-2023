import prisma from '../../lib/prisma';
import { makeGetFileParams, s3 } from './s3';
import NextCors from 'nextjs-cors';

export default async function handle(req, res) {
    await NextCors(req, res, {
        methods: ['GET'],
        origin: '*',
        optionsSuccessStatus: 200,
    })

    const url = "https://seniorscramblebucket.s3.us-east-2.amazonaws.com/"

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

    if (profile) {
        return res.json({
            status: 'ok',
            data: `${url}${profile.key}`
        })
    } else {
        return res.json({
            status: 'ok',
            data: ''
        })
    }
    
    
}

