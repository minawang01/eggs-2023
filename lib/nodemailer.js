import nodemailer from 'nodemailer'


export const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        //fix
        user: "seniorscramble2023@gmail.com",
        pass: "vanraczkgrtybqen"
    }
});