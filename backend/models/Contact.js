const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(

    {

        name: {

            type: String,
            required: true,
            trim: true

        },

        email: {

            type: String,
            required: true,
            trim: true

        },

        // 🇫🇷 Sujet
        subjectFr: {

            type: String,
            required: true,
            trim: true

        },

        // 🇬🇧 Subject
        subjectEn: {

            type: String,
            required: true,
            trim: true

        },

        // 🇫🇷 Message
        messageFr: {

            type: String,
            required: true,
            trim: true

        },

        // 🇬🇧 Message
        messageEn: {

            type: String,
            required: true,
            trim: true

        },

        isRead: {

            type: Boolean,
            default: false

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model(
    "Contact",
    contactSchema
);