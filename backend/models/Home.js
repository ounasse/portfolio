const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema({

    firstName: {
        type: String,
        default: ""
    },

    lastName: {
        type: String,
        default: ""
    },

    specialtyFr: {
        type: String,
        default: ""
    },

    specialtyEn: {
        type: String,
        default: ""
    },

    descriptionFr: {
        type: String,
        default: ""
    },

    descriptionEn: {
        type: String,
        default: ""
    },

    image: {
        type: String,
        default: ""
    },

    cvFr: {
        type: String,
        default: ""
    },

    cvEn: {
        type: String,
        default: ""
    }

}, {

    timestamps: true

});

module.exports = mongoose.model("Home", homeSchema);