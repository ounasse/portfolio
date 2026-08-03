const nodemailer = require("nodemailer");


const sendEmail = async (name, email, subject, message) => {


    const transporter = nodemailer.createTransport({

        service: "gmail",

        auth: {

            user: process.env.EMAIL_USER,

            pass: process.env.EMAIL_PASS

        }

    });



    const mailOptions = {

        from: process.env.EMAIL_USER,

        to: process.env.EMAIL_USER,

        subject: `Nouveau message Portfolio : ${subject}`,

        html: `

            <h2>Nouveau message depuis votre Portfolio</h2>

            <p><strong>Nom :</strong> ${name}</p>

            <p><strong>Email :</strong> ${email}</p>

            <p><strong>Sujet :</strong> ${subject}</p>

            <p><strong>Message :</strong></p>

            <p>${message}</p>

        `

    };


    await transporter.sendMail(mailOptions);


};


module.exports = sendEmail;