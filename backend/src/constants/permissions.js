const Role = require("../models/role.models");
const allPermissions = [
  //User Management
  "users.view",
  "users.viewById",
  "users.create",
  "users.edit",
  "users.delete",

  //Role Management
  "roles.view",
  "roles.viewById",
  "roles.create",
  "roles.edit",
  "roles.delete",

  //Product management admin side
  "product.view",
  "product.viewById",
  "product.create",
  "product.edit",
  "product.delete",

  //orders management
  "orders.view",
  "orders.viewById",
  "orders.updateStatus",

  //catrgory managment routes
  "category.view",
  "category.viewById",
  "category.create",
  "category.edit",
  "category.delete",
];

const permissions = {};

const buildPermissionsMap = async () => {
  const roles = await Role.find().lean();

  for (const role of roles) {
    permissions[role.name] = role.Permissions;
  }
};

module.exports = { buildPermissionsMap, permissions, allPermissions };
