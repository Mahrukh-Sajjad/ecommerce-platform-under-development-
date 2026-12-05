const jwt = require("jsonwebtoken");
const adminUser = require("../../models/adminUser.models");

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not found",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user and get Role details
    const user = await adminUser.findById(decoded.userId).populate("role");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Check Admin role
    if (!user.role) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // Store user information for next controllers
    req.user = user;

    next();
  } catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = auth;
