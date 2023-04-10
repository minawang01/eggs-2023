require('dotenv').config();

module.exports = {
	images: {
		domains: ['seniorscramblebucket.s3.us-east-2.amazonaws.com']
	},
	/*env: {
		DATABASE_URL: process.env.DATABASE_URL,
		S3_PUBLIC_KEY: process.env.S3_PUBLIC_KEY,
		S3_SECRET_KEY: process.env.S3_SECRET_KEY,
		NEXTAUTH_URL: process.env.NEXTAUTH_URL,
		NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
		SMTP_USER: process.env.SMTP_USER,
		EMAIL_SECRET: process.env.EMAIL_SECRET,
	}*/
}