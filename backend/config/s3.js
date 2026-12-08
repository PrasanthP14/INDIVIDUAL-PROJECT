const { S3Client } = require("@aws-sdk/client-s3");

const s3 = new S3Client({
    region: process.env.AWS_REGION,

    credentials: {
        accessKeyId: process.env.ANS_ACCESS_KEY_ID,
        secretAccessKey: process.env.ANS_SECRET_ACCESS_KEY
    }
});
module.exports =s3;