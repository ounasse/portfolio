const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const protect = require("../middleware/authMiddleware");

const {
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

// ================= GET ALL PROJECTS =================

router.get("/", getProjects);

// ================= GET ONE PROJECT =================

router.get("/:id", getProject);

// ================= CREATE PROJECT =================

router.post(
    "/",
    protect,
    upload.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "images",
            maxCount: 20
        },
        {
            name: "video",
            maxCount: 1
        },
        {
            name: "pdf",
            maxCount: 1
        }
    ]),
    createProject
);

// ================= UPDATE PROJECT =================

router.put(
    "/:id",
    protect,
    upload.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "images",
            maxCount: 20
        },
        {
            name: "video",
            maxCount: 1
        },
        {
            name: "pdf",
            maxCount: 1
        }
    ]),
    updateProject
);

// ================= DELETE PROJECT =================

router.delete(
    "/:id",
    protect,
    deleteProject
);

module.exports = router;