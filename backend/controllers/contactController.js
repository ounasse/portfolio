const Contact = require("../models/Contact");
const sendEmail = require("../services/emailService");

// ==========================
// GET ALL MESSAGES
// ==========================

exports.getMessages = async (req, res) => {
    try {

        const messages = await Contact.find().sort({
            createdAt: -1
        });

        res.json(messages);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// ==========================
// GET ONE MESSAGE
// ==========================

exports.getMessage = async (req, res) => {

    try {

        const message = await Contact.findById(req.params.id);

        if (!message) {

            return res.status(404).json({
                message: "Message introuvable"
            });

        }

        res.json(message);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ==========================
// SEND MESSAGE
// ==========================

exports.sendMessage = async (req, res) => {

    try {

        const message = new Contact({

            name: req.body.name,

            email: req.body.email,

            subjectFr: req.body.subjectFr,

            subjectEn: req.body.subjectEn,

            messageFr: req.body.messageFr,

            messageEn: req.body.messageEn

        });
        console.log(req.body);

        await message.save();

        await sendEmail(

            req.body.name,
            req.body.email,

            req.body.subjectFr || req.body.subjectEn,

            req.body.messageFr || req.body.messageEn

        );

        res.status(201).json({

            message: "Message envoyé avec succès"

        });

    } catch (error) {

    console.error(error);

    res.status(500).json({
        message: error.message
    });

}

};

// ==========================
// MARK AS READ
// ==========================

exports.markAsRead = async (req, res) => {

    try {

        const message = await Contact.findById(req.params.id);

        if (!message) {

            return res.status(404).json({

                message: "Message introuvable"

            });

        }

        message.isRead = true;

        await message.save();

        res.json({

            message: "Message marqué comme lu"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// ==========================
// DELETE MESSAGE
// ==========================

exports.deleteMessage = async (req, res) => {

    try {

        const message = await Contact.findById(req.params.id);

        if (!message) {

            return res.status(404).json({

                message: "Message introuvable"

            });

        }

        await message.deleteOne();

        res.json({

            message: "Message supprimé"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};