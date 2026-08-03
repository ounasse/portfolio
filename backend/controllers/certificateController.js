const Certificate = require("../models/Certificate");


// ======================
// GET ALL
// ======================

exports.getCertificates = async (req, res) => {

    try {

        const certificates = await Certificate.find().sort({

            issueDate: -1

        });

        res.json(certificates);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// ======================
// GET ONE
// ======================

exports.getCertificate = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({

                message: "Certificate introuvable"

            });

        }

        res.json(certificate);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// ======================
// CREATE
// ======================

exports.createCertificate = async (req, res) => {

    try {

        const certificate = new Certificate({

            titleFr: req.body.titleFr,

            titleEn: req.body.titleEn,

            organizationFr: req.body.organizationFr,

            organizationEn: req.body.organizationEn,

            issueDate: req.body.issueDate

        });

        if (req.files?.image) {

            certificate.image =
                "/uploads/images/" +
                req.files.image[0].filename;

        }

        if (req.files?.pdf) {

            certificate.pdf =
                "/uploads/pdf/" +
                req.files.pdf[0].filename;

        }

        await certificate.save();

        res.status(201).json({

            message: "Certificate ajouté avec succès",

            certificate

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// ======================
// UPDATE
// ======================

exports.updateCertificate = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({

                message: "Certificate introuvable"

            });

        }

        certificate.titleFr = req.body.titleFr;
        certificate.titleEn = req.body.titleEn;

        certificate.organizationFr = req.body.organizationFr;
        certificate.organizationEn = req.body.organizationEn;

        certificate.issueDate = req.body.issueDate;

        if (req.files?.image) {

            certificate.image =
                "/uploads/images/" +
                req.files.image[0].filename;

        }

        if (req.files?.pdf) {

            certificate.pdf =
                "/uploads/pdf/" +
                req.files.pdf[0].filename;

        }

        await certificate.save();

        res.json({

            message: "Certificate modifié avec succès",

            certificate

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// ======================
// DELETE
// ======================

exports.deleteCertificate = async (req, res) => {

    try {

        const certificate = await Certificate.findById(req.params.id);

        if (!certificate) {

            return res.status(404).json({

                message: "Certificate introuvable"

            });

        }

        await certificate.deleteOne();

        res.json({

            message: "Certificate supprimé avec succès"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};