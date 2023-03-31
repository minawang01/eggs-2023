import prisma from '../../lib/prisma'

// POST /api/user
// Required fields in body: uni, password
export default async function handle(req, res) {
  const {uni, password} = req.body
  console.log(req.body)

  if(req.method == 'GET') {
    let error = null
    let response = null
    let userExists = await prisma.user.findUnique({
      where: {
        uni: uni,
      },
    })
    if(!userExists) {
      error = "NO USER"
    }
    if(userExists && password == userExists[password]) {
      response = userExists["id"]
    } else {
      error = "WRONG PASSWORD"
    }
    let result = {
      "error": error,
      "result": response
    }
    res.json(result)
  } else {
    let userExists = await prisma.user.findUnique({
      where: {
        uni: uni,
      }
    })
    res.json(userExists)
  }
}
