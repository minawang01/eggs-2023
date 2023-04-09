import jwt from 'jsonwebtoken'
// Make an object serializable to JSON.
//
// Useful to convert an object which may contain non-serializeable data such as
// Dates to an object that doesn't
export function makeSerializable (o) {
    return JSON.parse(JSON.stringify(o))
}

export function checkValidInstagram(input) {

}


export function createToken(uni) {
    //fix
    //const EMAIL_SECRET="IAMOwu4ZIq"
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