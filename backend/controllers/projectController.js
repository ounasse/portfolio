const Project = require("../models/Project");

// ================= GET ALL PROJECTS =================

exports.getProjects = async (req, res) => {

    try {

        const projects = await Project.find().sort({
            createdAt: -1
        });

        res.json(projects);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= GET ONE PROJECT =================

exports.getProject = async (req, res) => {

    try {

        const project = await Project.findById(req.params.id);

        if (!project) {

            return res.status(404).json({
                message: "Projet introuvable"
            });

        }

        res.json(project);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= CREATE PROJECT =================

exports.createProject = async (req, res) => {

    try {

        const project = new Project({

            titleFr: req.body.titleFr || "",

            titleEn: req.body.titleEn || "",

            descriptionFr: req.body.descriptionFr || "",

            descriptionEn: req.body.descriptionEn || "",

            technologies: req.body.technologies
                ? req.body.technologies
                    .split(",")
                    .map(item => item.trim())
                : [],

            demo: req.body.demo || "",

            github: req.body.github || "",

            // Image principale
            image: req.files?.image
                ? "/uploads/images/" + req.files.image[0].filename
                : "",

            // Galerie
            images: req.files?.images
                ? req.files.images.map(file =>
                    "/uploads/images/" + file.filename
                )
                : [],

            // Video
            video: req.files?.video
                ? "/uploads/videos/" + req.files.video[0].filename
                : "",

            // PDF
            pdf: req.files?.pdf
                ? "/uploads/pdf/" + req.files.pdf[0].filename
                : ""

        });

        await project.save();

        res.status(201).json(project);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= UPDATE PROJECT =================

exports.updateProject = async (req, res) => {

    try {

        const project = await Project.findById(req.params.id);

        if (!project) {

            return res.status(404).json({
                message: "Projet introuvable"
            });

        }

        project.titleFr =
            req.body.titleFr || project.titleFr;

        project.titleEn =
            req.body.titleEn || project.titleEn;

        project.descriptionFr =
            req.body.descriptionFr || project.descriptionFr;

        project.descriptionEn =
            req.body.descriptionEn || project.descriptionEn;

        project.demo =
            req.body.demo || project.demo;

        project.github =
            req.body.github || project.github;

        if (req.body.technologies) {

            project.technologies =
                req.body.technologies
                    .split(",")
                    .map(item => item.trim());

        }

        // Image principale

        if (req.files?.image) {

            project.image =
                "/uploads/images/" +
                req.files.image[0].filename;

        }

        // Galerie

        if (req.files?.images) {

        const newImages = req.files.images.map(file =>
            "/uploads/images/" + file.filename
        );

        project.images = [
            ...project.images,
            ...newImages
        ];

}
        // Vidéo

        if (req.files?.video) {

            project.video =
                "/uploads/videos/" +
                req.files.video[0].filename;

        }

        // PDF

        if (req.files?.pdf) {

            project.pdf =
                "/uploads/pdf/" +
                req.files.pdf[0].filename;

        }

        await project.save();

        res.json({

            message: "Projet modifié avec succès",

            project

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= DELETE PROJECT =================

exports.deleteProject = async (req, res) => {

    try {

        const project = await Project.findById(req.params.id);

        if (!project) {

            return res.status(404).json({
                message: "Projet introuvable"
            });

        }

        await Project.findByIdAndDelete(req.params.id);

        res.json({
            message: "Projet supprimé avec succès"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};