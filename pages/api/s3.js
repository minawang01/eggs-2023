import  S3 from 'aws-sdk/clients/s3'

/*const S3_BUCKET_NAME="seniorscramblebucket"
const S3_ACCESS_KEY="AKIAZMFUHV4BTFBTFANF"
const S3_SECRET_KEY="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"*/

export const s3 = new S3({
    region: "us-east-2",
    accessKeyId: "AKIAZMFUHV4BTFBTFANF", //process.env.S3_ACCESS_KEY,
    secretAccessKey: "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" //process.env.S3_SECRET_KEY,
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

export function makePutFileParams(key, file) {
    console.log("putting files")
    return {
        Bucket: "seniorscramblebucket", //process.env.S3_BUCKET_NAME,
        Key: key,
        Expires: 600,
        type: file.type,
        Body: file,
    }
}

export function makeGetFileParams(key) {
    return {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: key,
        Expires: 60,
    }
}


