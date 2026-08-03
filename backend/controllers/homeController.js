const Home = require("../models/Home");

// ================= GET HOME =================

exports.getHome = async (req, res) => {

    try {

        let home = await Home.findOne();

        if (!home) {

            home = await Home.create({

                firstName: "",
                lastName: "",

                specialtyFr: "",
                specialtyEn: "",

                descriptionFr: "",
                descriptionEn: "",

                image: "",

                cvFr: "",
                cvEn: ""

            });

        }

        res.status(200).json(home);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ================= UPDATE HOME =================

exports.updateHome = async (req, res) => {

    try {

        let home = await Home.findOne();

        if (!home) {

            home = new Home();

        }

        // ================= NAME =================

        home.firstName = req.body.firstName || "";

        home.lastName = req.body.lastName || "";

        // ================= SPECIALTY =================

        home.specialtyFr = req.body.specialtyFr || "";

        home.specialtyEn = req.body.specialtyEn || "";

        // ================= DESCRIPTION =================

        home.descriptionFr = req.body.descriptionFr || "";

        home.descriptionEn = req.body.descriptionEn || "";

        // ================= IMAGE =================

        if (req.files?.image) {

            home.image =
                "/uploads/images/" +
                req.files.image[0].filename;

        }

        // ================= CV FR =================

        if (req.files?.cvFr) {

            home.cvFr =
                "/uploads/pdf/" +
                req.files.cvFr[0].filename;

        }

        // ================= CV EN =================

        if (req.files?.cvEn) {

            home.cvEn =
                "/uploads/pdf/" +
                req.files.cvEn[0].filename;

        }

        await home.save();

        res.status(200).json({

            message: "Home updated successfully",

            home

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: error.message

        });

    }

};