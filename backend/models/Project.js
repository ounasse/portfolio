const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(

{

    titleFr:{
        type:String,
        default:"",
        trim:true
    },

    titleEn:{
        type:String,
        default:"",
        trim:true
    },

    descriptionFr:{
        type:String,
        default:""
    },

    descriptionEn:{
        type:String,
        default:""
    },

    // Image principale
    image:{
        type:String,
        default:""
    },

    // Galerie d'images
    images:[
        {
            type:String
        }
    ],

    video:{
        type:String,
        default:""
    },

    pdf:{
        type:String,
        default:""
    },

    technologies:[
        {
            type:String,
            trim:true
        }
    ],

    github:{
        type:String,
        default:""
    },

    demo:{
        type:String,
        default:""
    }

},

{
    timestamps:true
}

);

module.exports = mongoose.model(
    "Project",
    projectSchema
);