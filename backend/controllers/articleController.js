const Article = require("../models/Article");

// ===================================================
// GET ALL ARTICLES + SEARCH + PAGINATION
// ===================================================

exports.getArticles = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 6;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const filter = {

            $or: [

                {
                    titleFr: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    titleEn: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ]

        };

        const articles = await Article.find(filter)

            .populate("author", "name email")

            .sort({
                createdAt: -1
            })

            .skip(skip)

            .limit(limit);

        const totalArticles =
            await Article.countDocuments(filter);

        res.json({

            articles,

            currentPage: page,

            totalPages: Math.ceil(totalArticles / limit),

            totalArticles

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// ===================================================
// GET ONE ARTICLE
// ===================================================

exports.getArticle = async (req, res) => {

    try {

        const article = await Article.findById(req.params.id)

            .populate("author", "name email");

        if (!article) {

            return res.status(404).json({

                message: "Article introuvable"

            });

        }

        res.json(article);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// ===================================================
// CREATE ARTICLE
// ===================================================

exports.createArticle = async (req, res) => {

    try {

        const article = await Article.create({

            titleFr: req.body.titleFr,

            contentFr: req.body.contentFr,

            titleEn: req.body.titleEn,

            contentEn: req.body.contentEn,

            image:

                req.files?.image

                    ? "/uploads/images/" + req.files.image[0].filename

                    : "",

            link:

                req.body.link || "",

            file:

                req.files?.file

                    ? "/uploads/files/" + req.files.file[0].filename

                    : "",

            author: req.user.id

        });

        res.status(201).json({

            message: "Article ajouté avec succès",

            article

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
// ===================================================
// UPDATE ARTICLE
// ===================================================

exports.updateArticle = async (req, res) => {

    console.log("========== UPDATE ARTICLE ==========");
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);


    try {

        const article = await Article.findById(req.params.id);

        if (!article) {

            return res.status(404).json({

                message: "Article introuvable"

            });

        }

        // ================= FR =================

        if (req.body.titleFr !== undefined) {

            article.titleFr = req.body.titleFr;

        }

        if (req.body.contentFr !== undefined) {

            article.contentFr = req.body.contentFr;

        }

        // ================= EN =================

        if (req.body.titleEn !== undefined) {

            article.titleEn = req.body.titleEn;

        }

        if (req.body.contentEn !== undefined) {

            article.contentEn = req.body.contentEn;

        }

        // ================= MAIN IMAGE =================

       if (req.files?.image) {

    article.image =
        "/uploads/images/" +
        req.files.image[0].filename;


    console.log(
        "NEW ARTICLE IMAGE =",
        article.image
    );

}

        // ================= LINK =================

        if (req.body.link !== undefined) {

            article.link = req.body.link;

        }

        // ================= FILE =================

        if (req.files?.file) {

            article.file =
                "/uploads/files/" +
                req.files.file[0].filename;

        }

       await article.save();


console.log(
    "SAVED IMAGE =",
    article.image
);



        res.json({

            message: "Article modifié avec succès",

            article

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// ===================================================
// DELETE ARTICLE
// ===================================================

exports.deleteArticle = async (req, res) => {

    try {

        const article = await Article.findById(req.params.id);

        if (!article) {

            return res.status(404).json({

                message: "Article introuvable"

            });

        }

        await Article.findByIdAndDelete(req.params.id);

        res.json({

            message: "Article supprimé avec succès"

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};