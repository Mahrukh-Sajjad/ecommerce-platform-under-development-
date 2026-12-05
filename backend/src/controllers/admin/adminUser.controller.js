const adminUser = require("../../models/adminUser.models");
const Role = require("../../models/role.models");
const generatePassword = require("generate-password");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const createUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    // Check required fields
    if (!name || !email || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email and role are required",
      });
    }

    // Check if user already exists
    const existingUser = await adminUser.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // Check if role exists
    const existingRole = await Role.findById(role);

    if (!existingRole) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    //Generate Random Password
    const generatedPassword = generatePassword.generate({
      length: 10,
      numbers: true,
      symbols: true,
      uppercase: true,
      lowercase: true,
    });

    //Hashed Password
    const hashedPassword = await bcrypt.hash(generatedPassword, 10);

    // Create user
    const user = await adminUser.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    //create email transporter
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,

      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Send password through email
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Your Account Credentials",
      html: `${generatedPassword}`,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully and credentials sent to email",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Error in create user:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const viewUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await adminUser
      .findById(id)
      .select("-password")
      .populate("role");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.log("view user error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const viewAllUsers = async (req, res) => {
  try {
    const users = await adminUser
      .find()
      .populate("role", "name")
      .select("-password");

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    console.log("view all users error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role } = req.body;
    // Find user
    const user = await adminUser.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    // Update name
    if (name) {
      user.name = name;
    }
    // Update email
    if (email) {
      const emailExists = await adminUser.findOne({
        email,
        _id: { $ne: id },
      });

      if (emailExists) {
        return res.status(409).json({
          success: false,
          message: "Email already exists",
        });
      }
      user.email = email;
    }
    // Update role
    if (role) {
      const existingRole = await Role.findById(role);

      if (!existingRole) {
        return res.status(404).json({
          success: false,
          message: "Role not found",
        });
      }

      user.role = role;
    }

    await user.save();
    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Update user error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the admin user
    const user = await adminUser.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Delete the user
    await adminUser.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log("Delete user error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { createUser, viewUser, viewAllUsers, updateUser, deleteUser };
