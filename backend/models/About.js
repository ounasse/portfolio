const mongoose = require("mongoose");


const aboutSchema = new mongoose.Schema(
{

    email:{
        type:String,
        default:""
    },


    phone:{
        type:String,
        default:""
    },


    address:{
        type:String,
        default:""
    },


    languages:{
        type:String,
        default:""
    },


    diplomaFr:{
        type:String,
        default:""
    },


    diplomaEn:{
        type:String,
        default:""
    },



    descriptionFr:{
        type:String,
        default:""
    },


    descriptionEn:{
        type:String,
        default:""
    },



    // ================= SOCIAL LINKS =================


    facebook:{
        type:String,
        default:""
    },


    instagram:{
        type:String,
        default:""
    },


    twitter:{
        type:String,
        default:""
    },


    linkedin:{
        type:String,
        default:""
    }


},
{
    timestamps:true
});


module.exports = mongoose.model(
    "About",
    aboutSchema
);