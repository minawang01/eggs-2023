import  S3 from 'aws-sdk/clients/s3'

/*const S3_BUCKET_NAME="seniorscramblebucket"
const S3_ACCESS_KEY="AKIAZMFUHV4BTFBTFANF"
const S3_SECRET_KEY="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"*/

export const s3 = new S3({
    region: "us-east-2",
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
})

/*export function createURL(key,type) {
    return {
        Bucket: process.env.S3_BUCKET_NAME,
        Fields: {
            key: key,
            'Content-Type': type,
        },
        Expires: 600
    }
}*/

export function makePutFileParams(key, type, file) {
    return {
        Bucket: "seniorscramblebucket", //process.env.S3_BUCKET_NAME,
        Key: key,
        Expires: 600,
        Body: file,
        ContentType: type
    }
}

export function makeGetFileParams(key) {
    return {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
        Expires: 60,
    }
}


