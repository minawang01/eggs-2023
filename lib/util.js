import jwt from 'jsonwebtoken'

export function makeSerializable (o) {
    return JSON.parse(JSON.stringify(o))
}

export function checkValidInstagram(input) {

}


export function createToken(uni) {
    return jwt.sign(
        {
            user: uni,
        },
        process.env.EMAIL_SECRET,
        {
            expiresIn: '1d',
        },
    )
}