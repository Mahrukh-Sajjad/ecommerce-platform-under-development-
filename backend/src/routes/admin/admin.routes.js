const express = require("express");
const adminAuth = require("../../controllers/admin/adminAuth.controller");
const adminDashboard = require("../../controllers/admin/adminDashboard.controller");
const authAdminMiddleware = require("../../middleware/admin/authAdmin.middleware");
const getAdminStats = require("../../controllers/admin/adminStats.controller");
const uploadToCloudinary = require("../../middleware/storage.middleware");
const upload = require("../../middleware/upload");
const {
  createRole,
  viewRole,
  updateRole,
  deleteRole,
  getRoleById,
} = require("../../controllers/admin/adminRoles.controller");

const {
  createUser,
  viewUser,
  updateUser,
  deleteUser,
  viewAllUsers,
} = require("../../controllers/admin/adminUser.controller");

const {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../../controllers/admin/products.controller");
const {
  requirePermission,
} = require("../../middleware/admin/permissions.middleware");

const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../../controllers/admin/category.controller");

const {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require("../../controllers/admin/orders.controller");
const getAllPermissions = require("../../controllers/admin/permissions.controller");
const ordersModels = require("../../models/orders.models");

const router = express.Router();

router.post("/admlogins", adminAuth.adminLogin);
router.post("/verAdmOtp", adminAuth.verifyAdminOtp);
router.get("/dashboard", authAdminMiddleware, adminDashboard);
router.post("/change-password", authAdminMiddleware, adminAuth.changePassword);
router.post("/admForgotPass", adminAuth.forgotAdminPassword);
router.post("/resetAdmPass", adminAuth.resetAdminPassword);
router.get("/adminLogout", authAdminMiddleware, adminAuth.adminLogout);
router.get("/getAdminStats", authAdminMiddleware, getAdminStats);
router.get("/getAllPermissions", authAdminMiddleware, getAllPermissions);

//admin role manaagement routes
router.post(
  "/createRole",
  authAdminMiddleware,
  requirePermission("roles.create"),
  createRole,
);
router.get(
  "/viewRole",
  authAdminMiddleware,
  requirePermission("roles.view"),
  viewRole,
);
router.get(
  "/getRoleById/:id",
  authAdminMiddleware,
  requirePermission("roles.viewById"),
  getRoleById,
);
router.put(
  "/updateRole/:id",
  authAdminMiddleware,
  requirePermission("roles.edit"),
  updateRole,
);
router.delete(
  "/deleteRole/:id",
  authAdminMiddleware,
  requirePermission("roles.delete"),
  deleteRole,
);

// user management routes

router.post(
  "/createUser",
  authAdminMiddleware,
  requirePermission("users.create"),
  createUser,
);
router.get(
  "/viewUser/:id",
  authAdminMiddleware,
  requirePermission("users.viewById"),
  viewUser,
);
router.get(
  "/viewAllUser",
  authAdminMiddleware,
  requirePermission("users.view"),
  viewAllUsers,
);
router.put(
  "/updateUser/:id",
  authAdminMiddleware,
  requirePermission("users.edit"),
  updateUser,
);
router.delete(
  "/deleteUser/:id",
  authAdminMiddleware,
  requirePermission("users.delete"),
  deleteUser,
);

// Product Management routes

router.post(
  "/createProduct",
  authAdminMiddleware,
  requirePermission("product.create"),
  upload.single("image"),
  uploadToCloudinary,
  createProduct,
);
router.get(
  "/getAllProducts",
  authAdminMiddleware,
  requirePermission("product.view"),
  getAllProducts,
);
// router.get(
//   "/getSingleProduct/:id",
//   authAdminMiddleware,
//   requirePermission("product.viewById"),
//   getSingleProduct,
// );
router.put(
  "/updateProduct/:id",
  authAdminMiddleware,
  requirePermission("product.edit"),
  upload.single("image"),
  uploadToCloudinary,
  updateProduct,
);
router.delete(
  "/deleteProduct/:id",
  authAdminMiddleware,
  requirePermission("product.delete"),
  deleteProduct,
);

//Category management Routes
router.post(
  "/createCategory",
  authAdminMiddleware,
  requirePermission("category.create"),
  upload.single("image"),
  uploadToCloudinary,
  createCategory,
);

router.get(
  "/getAllCategories",
  authAdminMiddleware,
  requirePermission("category.view"),
  getAllCategories,
);

router.get(
  "/viewCategoryById/:id",
  authAdminMiddleware,
  requirePermission("category.viewById"),
  getCategoryById,
);

router.put(
  "/updateCategory/:id",
  authAdminMiddleware,
  requirePermission("category.update"),
  updateCategory,
);

router.delete(
  "/deleteCategory/:id",
  authAdminMiddleware,
  requirePermission("category.delete"),
  deleteCategory,
);
// Orders admin routes

router.get(
  "/getAllOrders",
  authAdminMiddleware,
  requirePermission("orders.view"),
  getAllOrders,
);

router.get(
  "/getOrdersById",
  authAdminMiddleware,
  requirePermission("orders.viewById"),
  getOrderById,
);

router.put(
  "/updateOrderStatus/:id",
  authAdminMiddleware,
  requirePermission("orders.updateStatus"),
  updateOrderStatus,
);

module.exports = router;
