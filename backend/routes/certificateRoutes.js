const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const auth = require("../middleware/authMiddleware");

const {

    getCertificates,
    getCertificate,
    createCertificate,
    updateCertificate,
    deleteCertificate

} = require("../controllers/certificateController");


// ===== PUBLIC =====

router.get("/", getCertificates);

router.get("/:id", getCertificate);


// ===== ADMIN =====

router.post(

    "/",

    auth,

    upload.fields([

        {

            name: "image",
            maxCount: 1

        },

        {

            name: "pdf",
            maxCount: 1

        }

    ]),

    createCertificate

);


router.put(

    "/:id",

    auth,

    upload.fields([

        {

            name: "image",
            maxCount: 1

        },

        {

            name: "pdf",
            maxCount: 1

        }

    ]),

    updateCertificate

);


router.delete(

    "/:id",

    auth,

    deleteCertificate

);


module.exports = router;