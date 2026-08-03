const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");



// ================= REGISTER ADMIN =================

exports.register = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        const userExists = await User.findOne({ email });


        if (userExists) {

            return res.status(400).json({
                message: "Cet email existe déjà."
            });

        }



        const hashedPassword = await bcrypt.hash(
            password,
            10
        );



        const user = await User.create({

            name,
            email,
            password: hashedPassword,
            role: "admin"

        });



        res.status(201).json({

            message: "Administrateur créé avec succès."

        });



    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};






// ================= LOGIN ADMIN =================


exports.login = async (req, res) => {


    try {


        const {
            email,
            password
        } = req.body;



        const user = await User.findOne({ email });



        if (!user) {

            return res.status(404).json({

                message: "User not found"

            });

        }



        const isMatch = await bcrypt.compare(

            password,

            user.password

        );



        if (!isMatch) {

            return res.status(401).json({

                message: "Password incorrect"

            });

        }




        if (user.role !== "admin") {

            return res.status(403).json({

                message: "Access denied"

            });

        }




        const token = jwt.sign(

            {

                id: user._id,
                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );





        res.json({

            message: "Login successful",

            token,

            role: user.role

        });




    } catch (error) {


        res.status(500).json({

            message: error.message

        });

    }

};








// ================= CHANGE PASSWORD =================


exports.changePassword = async (req, res) => {


    try {


        const userId = req.user.id;



        const {
            oldPassword,
            newPassword
        } = req.body;



        const user = await User.findById(userId);



        if (!user) {

            return res.status(404).json({

                message: "User not found"

            });

        }



        const passwordMatch = await bcrypt.compare(

            oldPassword,

            user.password

        );



        if (!passwordMatch) {

            return res.status(400).json({

                message: "Ancien mot de passe incorrect"

            });

        }




        user.password = await bcrypt.hash(

            newPassword,

            10

        );



        await user.save();




        res.json({

            message: "Mot de passe changé avec succès"

        });



    } catch (error) {


        res.status(500).json({

            message: error.message

        });

    }

};









// ================= FORGOT PASSWORD =================


exports.forgotPassword = async (req, res) => {


    try {


        const { email } = req.body;



        const user = await User.findOne({ email });



        if (!user) {

            return res.status(404).json({

                message: "Email non trouvé"

            });

        }





        const resetToken = crypto
            .randomBytes(32)
            .toString("hex");




        user.resetPasswordToken = resetToken;


        user.resetPasswordExpire =
            Date.now() + 15 * 60 * 1000;




        await user.save();





        const resetURL =

        `http://localhost:5173/reset-password/${resetToken}`;






        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {

                user: process.env.EMAIL_USER,

                pass: process.env.EMAIL_PASS

            }

        });







        await transporter.sendMail({


            from: process.env.EMAIL_USER,


            to: user.email,


            subject: "Reset Password Portfolio",



            html: `

            <h2>Reset Password</h2>

            <p>Cliquez sur le lien pour changer votre mot de passe:</p>

            <a href="${resetURL}">
                Reset Password
            </a>

            `


        });






        res.json({

            message: "Email envoyé"

        });





    } catch (error) {


        res.status(500).json({

            message: error.message

        });

    }

};









// ================= RESET PASSWORD =================


exports.resetPassword = async (req, res) => {


    try {


        const { token } = req.params;


        const { password } = req.body;





        const user = await User.findOne({


            resetPasswordToken: token,


            resetPasswordExpire: {

                $gt: Date.now()

            }


        });






        if (!user) {


            return res.status(400).json({

                message: "Token invalide ou expiré"

            });


        }






        user.password = await bcrypt.hash(

            password,

            10

        );





        user.resetPasswordToken = undefined;


        user.resetPasswordExpire = undefined;




        await user.save();






        res.json({

            message: "Mot de passe réinitialisé avec succès"

        });





    } catch (error) {


        res.status(500).json({

            message: error.message

        });

    }

};