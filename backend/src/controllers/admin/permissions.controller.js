const { allPermissions } = require("../../constants/permissions.js");

const getAllPermissions = (req, res) => {
  res.status(200).json({
    success: true,
    allPermissions,
  });
};

module.exports = getAllPermissions;
