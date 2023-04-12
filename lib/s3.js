import  S3 from 'aws-sdk/clients/s3'


export const s3 = new S3({
    region: "us-east-2",
    accessKeyId: process.env.S3_PUBLIC_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY
})

export function makePutFileParams(key, file) {
    return {
        Bucket: "seniorscramblebucket",
        Key: key,
        Expires: 600,
        type: file.type,
        Body: file,
    }
}


