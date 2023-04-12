import prisma from '../../lib/prisma'
import CryptoJS from 'crypto-js'

export default async function handle(req, res) {
  const {first_name, last_name, uni, password, email} = req.body
  const encrypted_password = CryptoJS.AES.encrypt(password, process.env.ENCRYPTION_KEY).toString();


  try {
    let new_user = await prisma.user.create({
      data: {
          uni: uni.toLowerCase(),
          password: encrypted_password,
          email: email.toLowerCase(),
          first_name: first_name,
          last_name: last_name,
      }
    })
    res.json(new_user)
  } catch(err) {
    res.status(401).json(err)
  }
}
