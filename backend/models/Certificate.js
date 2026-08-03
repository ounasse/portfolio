const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(

    {

        // 🇫🇷 Français
        titleFr: {

            type: String,
            required: true

        },

        organizationFr: {

            type: String,
            required: true

        },

        // 🇬🇧 English
        titleEn: {

            type: String,
            required: true

        },

        organizationEn: {

            type: String,
            required: true

        },

        issueDate: {

            type: Date,
            required: true

        },

        image: {

            type: String,
            default: ""

        },

        pdf: {

            type: String,
            default: ""

        }

    },

    {

        timestamps: true

    }

);

module.exports = mongoose.model(
    "Certificate",
    certificateSchema
);