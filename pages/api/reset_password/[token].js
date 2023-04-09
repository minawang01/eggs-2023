import jwt from "jsonwebtoken"

export default async function handle(req, res) {
    const token = req.query.token
    console.log(token)
    try {
        const {user} = jwt.verify(token, "IAMOwu4ZIq")
        return res.redirect('/reset_password')
    } catch(err) {
        console.log(err)
        return res.redirect('/auth/signup')
    }
}