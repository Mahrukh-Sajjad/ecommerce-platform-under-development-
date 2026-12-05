const Role = require("../../models/role.models");
const mongoose = require("mongoose");
const {
  buildPermissionsMap,
  permissions,
} = require("../../constants/permissions");

const createRole = async (req, res) => {
  try {
    const { name, Permissions } = req.body;

    //Check Required fields
    if (!name || !Permissions) {
      return res.status(400).json({
        success: false,
        message: "Role name and Permissions are required",
      });
    }

    //Check Permissions is an array
    if (!Array.isArray(Permissions)) {
      return res.status(400).json({
        success: false,
        message: "Permissions must be an array",
      });
    }

    //Atleast One permission
    if (Permissions.length == 0) {
      return res.status(400).json({
        success: false,
        message: "Atleast one permission is required",
      });
    }

    //Check if role already exists
    const existingRole = await Role.findOne({ name });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: "Role already exists",
      });
    }

    //Create Role

    const role = await Role.create({
      name,
      Permissions,
    });

    //updating permissions array
    await buildPermissionsMap();

    //send response
    return res.status(201).json({
      success: true,
      message: "Role created successfully",
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const viewRole = async (req, res) => {
  try {
    const roles = await Role.find();

    return res.status(200).json({
      success: true,
      message: "Role fetched successfully",
      roles,
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "invalid role id",
      });
    }
    const role = await Role.findById(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: "role not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Role fetched successfully",
      role,
    });
  } catch (error) {
    console.log("error why gettig role by id:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, Permissions } = req.body;

    //Check if role exists
    const role = await Role.findById(id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    //update role name if provided
    if (name) {
      role.name = name;
    }

    // Update permissions if provided
    if (Permissions) {
      if (!Array.isArray(Permissions)) {
        return res.status(400).json({
          success: false,
          message: "Permissions must be an array",
        });
      }

      if (Permissions.length === 0) {
        return res.status(400).json({
          success: false,
          message: "At least one permission is required",
        });
      }

      role.Permissions = Permissions;
    }
    // Save changes
    await role.save();

    return res.status(200).json({
      success: true,
      message: "Role updated successfully",
      role,
    });
  } catch (error) {
    console.log("Update role er(ror", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;
    // Find role
    const role = await Role.findById(id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    // Delete role
    await Role.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Role deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleting the role", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { createRole, viewRole, getRoleById, updateRole, deleteRole };
