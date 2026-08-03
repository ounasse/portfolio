const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
    getHome,
    updateHome
} = require("../controllers/homeController");

router.get("/", getHome);

router.put(
    "/",
    protect,
    upload.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "cvFr",
            maxCount: 1
        },
        {
            name: "cvEn",
            maxCount: 1
        }
    ]),
    updateHome
);

module.exports = router;