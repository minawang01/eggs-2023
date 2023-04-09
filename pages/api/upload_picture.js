import {s3, makePutFileParams, makeGetFileParams, createURL} from './s3'
import prisma from '../../lib/prisma'
import { withFileUpload } from 'next-multiparty';
import { getConfig } from 'formidable'

async function handle(req, res) {  
    const uni = req.fields.uni
    const file = req.file
    const key = [uni, file.originalFilename].join('_')
    const buf = await file.toBuffer()
    const fileParams = makePutFileParams(key, file.mimetype, buf)
    try {
        await s3.upload(fileParams, async (error, data) => {
            if(error) {
                console.log(error)
            } else {
                res.json({
                    status: 'ok',
                    data: key
                })
            }
        })
    } catch(err) {
        console.log(err)
    }
}

export const config = {
    api: {
      bodyParser: false,
    },
};


export default withFileUpload(handle)
//export const config = getConfig()
