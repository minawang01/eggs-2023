import  S3 from 'aws-sdk/clients/s3'

const S3_BUCKET_NAME="seniorscramblebucket"
const S3_PUBLIC_KEY="AKIAZMFUHV4BTFBTFANF"
const S3_SECRET_KEY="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"

export const s3 = new S3({
    region: "us-east-2",
    accessKeyId: S3_PUBLIC_KEY,
    secretAccessKey: S3_SECRET_KEY,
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


