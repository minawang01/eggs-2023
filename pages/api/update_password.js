import prisma from '../../lib/prisma'
import CryptoJS from 'crypto-js'

export default async function handle(req, res) {
    const {uni, password} = req.body
    const encrypted_password = CryptoJS.AES.encrypt(password, process.env.ENCRYPTION_KEY).toString();


    try {
        const user = await prisma.user.update({
            where: {
                uni: uni.toLowerCase()
            },
            data: {
                password: encrypted_password
            }
        })
        return res.json(user)
    } catch(err) {
        console.log(err)
        return res.status(500)
    }    
  }
  