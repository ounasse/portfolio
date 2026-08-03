const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const protect = require("../middleware/authMiddleware");

const {

    createArticle,
    getArticles,
    getArticle,
    deleteArticle,
    updateArticle

} = require("../controllers/articleController");


// =====================================================
// GET ALL ARTICLES
// =====================================================

router.get(
    "/",
    getArticles
);


// =====================================================
// GET ONE ARTICLE
// =====================================================

router.get(
    "/:id",
    getArticle
);


// =====================================================
// UPLOAD IMAGE INSIDE EDITOR (TipTap)
// =====================================================

router.post(

    "/upload-image",

    protect,

    upload.single("image"),

    (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({

                    message: "Aucune image"

                });

            }

            res.json({

                url:
                    "/uploads/images/" +
                    req.file.filename

            });

        }

        catch (error) {

            res.status(500).json({

                message: error.message

            });

        }

    }

);


// =====================================================
// CREATE ARTICLE
// =====================================================

router.post(

    "/",

    protect,

    upload.fields([

        {

            name: "image",
            maxCount: 1

        },

        {

            name: "file",
            maxCount: 1

        }

    ]),

    createArticle

);


// =====================================================
// UPDATE ARTICLE
// =====================================================

router.put(

    "/:id",

    protect,

    upload.fields([

        {

            name: "image",
            maxCount: 1

        },

        {

            name: "file",
            maxCount: 1

        }

    ]),

    updateArticle

);


// =====================================================
// DELETE ARTICLE
// =====================================================

router.delete(

    "/:id",

    protect,

    deleteArticle

);

module.exports = router;