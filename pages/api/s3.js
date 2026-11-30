import S3 from 'aws-sdk/clients/s3'

// Credentials come from the environment. Never commit them.
const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME

export const s3 = new S3({
    region: "us-east-2",
    accessKeyId: process.env.S3_PUBLIC_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
})

export function makePutFileParams(key, file) {
    return {
        Bucket: S3_BUCKET_NAME,
        Key: key,
        Expires: 600,
        type: file.type,
        Body: file,
    }
}
