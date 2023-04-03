import prisma from '../../lib/prisma'

export default async function handle(req, res) {
  const {first_name, last_name, uni, password, email} = req.body

  let new_user = await prisma.user.create({
    data: {
        uni: uni,
        password: password,
        email: email,
        first_name: first_name,
        last_name: last_name,
    }
  })
  console.log(new_user)
  res.json(new_user)
}
