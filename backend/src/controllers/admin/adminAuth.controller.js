const adminUser = require("../../models/adminUser.models");
const OTP = require("../../models/otp.models");
const bcrypt = require("bcrypt");
const otpGenerator = require("otp-generator");
const sendEmail = require("../../../helper/send_email.helper");
const jwt = require("jsonwebtoken");
const Role = require("../../models/role.models");
const mongoose = require("mongoose");

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find Admin by email and get Role details
    const user = await adminUser.findOne({ email }).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    // Check user has Admin role
    if (!user.role) {
      return res.status(403).json({
        success: false,
        message: "Access Denied, admin only",
      });
    }

    // Check Password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    // Generate OTP
    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
      digits: true,
    });

    // Save OTP
    const savedOtp = await OTP.create({
      email,
      otp,
    });

    // Send OTP
    await sendEmail(email, "Admin login otp", otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email",
    });
  } catch (error) {
    console.log("Admin login error", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const verifyAdminOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const allOtps = await OTP.find({ email }).sort({ createdAt: -1 });

    console.log("OTPs in database:", allOtps);

    const otpRecord = await OTP.findOne({
      email,
      otp,
    }).sort({ createdAt: -1 });

    if (!otpRecord) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired otp",
      });
    }

    // Find admin and get role details
    const user = await adminUser.findOne({ email }).populate("role");

    if (!user || !user.role) {
      return res.status(403).json({
        success: false,
        message: "Admin access denied",
      });
    }

    // Create token
    const token = jwt.sign(
      {
        userId: user._id,
        roleId: user.role._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    // Delete OTP after successful verification
    await OTP.deleteMany({ email });

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token,
    });
  } catch (error) {
    console.log("admin otp verification error", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "old password and new password are required",
      });
    }

    const admin = await adminUser.findById(req.user);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }
    const isPasswordCorrect = await bcrypt.compare(oldPassword, admin.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Old password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    admin.password = hashedPassword;

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const forgotAdminPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }
    const admin = await adminUser.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }
    // Generate OTP
    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
      digits: true,
    });

    // Save OTP
    await OTP.create({
      email,
      otp,
    });

    await sendEmail(email, "Admin forgot password otp", otp);
    return res.status(200).json({
      success: true,
      message: "OTP sent to your email",
    });
  } catch (error) {
    console.log("Forgot admin password error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const resetAdminPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Check required fields
    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email, OTP and new password are required",
      });
    }

    // Find admin and get role details
    const admin = await adminUser.findOne({ email }).populate("role");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    // Check admin role
    if (!admin.role) {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    // Find OTP
    const otpRecord = await OTP.findOne({
      email,
      otp,
    }).sort({ createdAt: -1 });

    if (!otpRecord) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update admin password
    admin.password = hashedPassword;
    await admin.save();

    // Delete used OTP
    await OTP.deleteMany({ email });

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log("Reset admin password error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const adminLogout = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully",
    });
  } catch (error) {
    console.error("Admin logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};

module.exports = {
  adminLogin,
  verifyAdminOtp,
  changePassword,
  forgotAdminPassword,
  resetAdminPassword,
  adminLogout,
};
