const express = require("express");

const router = express.Router();

const {
    getProfile,
    createProfile,
    updateProfile
} = require("../controllers/profileController");

const auth = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");


// GET profile (public)
router.get("/", getProfile);


// CREATE profile (admin)
router.post(
    "/",
    auth,
    upload.fields([
        {
            name: "photo",
            maxCount: 1
        },
        {
            name: "cv",
            maxCount: 1
        }
    ]),
    createProfile
);


// UPDATE profile (admin)
router.put(
    "/",
    auth,
    upload.fields([
        {
            name: "photo",
            maxCount: 1
        },
        {
            name: "cv",
            maxCount: 1
        }
    ]),
    updateProfile
);


module.exports = router;