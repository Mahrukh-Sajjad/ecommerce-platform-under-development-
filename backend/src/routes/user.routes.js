const express = require("express");
const Auth = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const Password = require("../controllers/password.controller");
const {
  getAllProducts,
  getProductById,
  getProductsByCategory,
} = require("../controllers/product.controller");
const {
  getAllCategories,
  getCategoryById,
} = require("../controllers/category.controller");

const {
  createOrder,
  getMyOrders,
  getMyOrderById,
  cancelMyOrder,
} = require("../controllers/order.controller");

const router = express.Router();

router.post("/otp", Auth.sendOtp);
router.post("/signup", Auth.signup);
router.post("/login", Auth.login);
router.get("/me", authMiddleware, Auth.me);
router.post("/logout", authMiddleware, Auth.logout);
router.post("/forgot", Password.forgotPassword);
router.post("/resetPass", Password.resetPassword);

//Product Management routes
router.get("/getAllProducts", getAllProducts);
router.get("/getProductById/:id", getProductById);
router.get("/getProductsByCategory/:categoryId", getProductsByCategory);

//Category management routes
router.get("/getAllCategories", getAllCategories);
router.get("/getCategoryById/:id", getCategoryById);

//Order Management routes

router.post("/createOrder", authMiddleware, createOrder);
router.get("/getMyOrders", authMiddleware, getMyOrders);
router.get("/getMyOrderById/:id", authMiddleware, getMyOrderById);
router.put("/cancelMyOrder/:id", authMiddleware, cancelMyOrder);

module.exports = router;
