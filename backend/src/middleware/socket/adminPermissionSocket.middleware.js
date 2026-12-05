const Role = require("../../models/role.models");

const adminPermissionSocket = (requiredPermission) => {
  return async (socket, next) => {
    try {
      const role = await Role.findById(socket.roleId);
      if (!role) {
        return next(new Error("Role not found"));
      }
      if (!role.Permissions.includes(requiredPermission)) {
        return next(new Error("Permission denied"));
      }
      next();
    } catch (error) {
      return next(new Error("Permission check failed"));
    }
  };
};

module.exports = adminPermissionSocket;
