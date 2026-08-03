const express = require("express");
const router = express.Router();


const {
    register,
    login,
    changePassword,
    forgotPassword,
    resetPassword

} = require("../controllers/authController");


const protect = require("../middleware/authMiddleware");




// ================= REGISTER ADMIN =================

router.post(
    "/register",
    register
);




// ================= LOGIN ADMIN =================

router.post(
    "/login",
    login
);




// ================= CHANGE PASSWORD =================

router.put(
    "/change-password",
    protect,
    changePassword
);




// ================= FORGOT PASSWORD =================

router.post(
    "/forgot-password",
    forgotPassword
);




// ================= RESET PASSWORD =================

router.post(
    "/reset-password/:token",
    resetPassword
);



module.exports = router;