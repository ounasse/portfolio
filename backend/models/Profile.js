const mongoose = require("mongoose");


const profileSchema = new mongoose.Schema(

{

    fullName: {

        type: String,

        required: true,

        trim: true

    },


    title: {

        type: String,

        required: true,

        trim: true

    },


    description: {

        type: String,

        default: "",

        trim: true

    },


    photo: {

        type: String,

        default: ""

    },


    cv: {

        type: String,

        default: ""

    },


    linkedin: {

        type: String,

        default: ""

    },


    facebook: {

        type: String,

        default: ""

    },


    instagram: {

        type: String,

        default: ""

    },


    twitter: {

        type: String,

        default: ""

    },


    email: {

        type: String,

        default: "",

        lowercase: true

    },


    phone: {

        type: String,

        default: ""

    },


    address: {

        type: String,

        default: ""

    },


    languages:[

        {

            type:String,

            trim:true

        }

    ]

},


{

timestamps:true

}


);


module.exports = mongoose.model(
    "Profile",
    profileSchema
);