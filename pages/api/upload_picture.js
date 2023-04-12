import {s3, makePutFileParams } from './s3'
import prisma from '../../lib/prisma'
import { withFileUpload } from 'next-multiparty';

async function handle(req, res) {  
    const uni = req.fields.uni
    const file = req.file
    console.log(uni)
    console.log(file.name)
    const key = [uni, file.originalFilename].join('_')
    const buf = await file.toBuffer()
    const fileParams = makePutFileParams(key, file.mimetype, buf)
    try {
        await s3.upload(fileParams, async (error, data) => {
            if(error) {
                console.log(error)
                return res.status(400).json()
            } else {
                return res.json({
                    status: 'ok',
                    data: key
                })
            }
        })
    } catch(err) {
        console.log(err)
        return res.status(400).json()
    }
}

export const config = {
    api: {
      bodyParser: false,
      limit: '6mb'
    },
};


export default withFileUpload(handle)