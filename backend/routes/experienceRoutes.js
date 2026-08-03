const express = require("express");

const router = express.Router();


const protect = require("../middleware/authMiddleware");


const {

    getExperiences,
    getExperience,
    createExperience,
    updateExperience,
    deleteExperience

} = require("../controllers/experienceController");





// GET ALL

router.get(
    "/",
    getExperiences
);





// GET ONE BY ID

router.get(
    "/:id",
    getExperience
);






// CREATE

router.post(
    "/",
    protect,
    createExperience
);






// UPDATE

router.put(
    "/:id",
    protect,
    updateExperience
);






// DELETE

router.delete(
    "/:id",
    protect,
    deleteExperience
);





module.exports = router;