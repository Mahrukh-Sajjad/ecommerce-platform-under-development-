const express = require("express");
const Auth = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const Password = require("../controllers/password.controller");

const router = express.Router();

router.post("/otp", Auth.sendOtp);
router.post("/signup", Auth.signup);
router.post("/login", Auth.login);
router.get("/me", authMiddleware, Auth.me);
router.post("/forgot", Password.forgotPassword);
router.post("/resetPass", Password.resetPassword);

module.exports = router;
