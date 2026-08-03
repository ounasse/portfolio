const Project = require("../models/Project");
const Article = require("../models/Article");
const Contact = require("../models/Contact");
const Certificate = require("../models/Certificate");
const Experience = require("../models/Experience");


// ==========================
// GET STATISTICS
// ==========================

exports.getStatistics = async (req, res) => {

    try {

        const projects =
            await Project.countDocuments();

        const articles =
            await Article.countDocuments();

        const messages =
            await Contact.countDocuments();

        const certificates =
            await Certificate.countDocuments();

        const experiences =
            await Experience.countDocuments();


        res.json({

            projects,
            articles,
            messages,
            certificates,
            experiences

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};