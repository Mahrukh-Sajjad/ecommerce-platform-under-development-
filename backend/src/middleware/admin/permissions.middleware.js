const { permissions } = require("../../constants/permissions");
const adminUser = require("../../models/adminUser.models");
const requirePermission = (permission) => {
  return async (req, res, next) => {
    const user = await adminUser.findById(req.user._id).populate("role");
    const role = user.role;

    console.log("role", role);

    if (!role) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    console.log("role:", role);
    console.log("role.name:", role?.name);
    console.log("permissions:", permissions);
    console.log("permissions for role:", permissions[role?.name]);

    if (!permissions[role.name].includes(permission)) {
      return res.status(403).json({
        message: "Insufficient permissions",
      });
    }
    next();
  };
};

module.exports = { requirePermission };
