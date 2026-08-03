const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
{
    // ================= FR =================

    titleFr:{
        type:String,
        required:true
    },

    contentFr:{
        type:String,
        required:true
    },

    // ================= EN =================

    titleEn:{
        type:String,
        required:true
    },

    contentEn:{
        type:String,
        required:true
    },

    // ================= MAIN IMAGE =================

    image:{
        type:String,
        default:""
    },

    // ================= LINK =================

    link:{
        type:String,
        default:""
    },

    // ================= FILE =================

    file:{
        type:String,
        default:""
    },

    // ================= AUTHOR =================

    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

},
{
    timestamps:true
});

module.exports = mongoose.model(
    "Article",
    articleSchema
);