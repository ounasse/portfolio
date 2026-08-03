const mongoose = require("mongoose");


const experienceSchema = new mongoose.Schema(

{

    // 🇫🇷 Français
    titleFr: {

        type: String,
        required: true

    },


    companyFr: {

        type: String,
        required: true

    },


    descriptionFr: {

        type: String,
        required: true

    },



    // 🇬🇧 English
    titleEn: {

        type: String,
        required: true

    },


    companyEn: {

        type: String,
        required: true

    },


    descriptionEn: {

        type: String,
        required: true

    },



    location: {

        type: String,
        default: ""

    },


    startDate: {

        type: Date,
        required: true

    },


    endDate: {

        type: Date,
        default: null

    },


    current: {

        type: Boolean,
        default: false

    },


    skills: [

        {

            type: String

        }

    ]

},


{

    timestamps: true

}


);


module.exports = mongoose.model(
    "Experience",
    experienceSchema
);