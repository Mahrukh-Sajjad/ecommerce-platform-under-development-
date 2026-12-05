const mongoose = require("mongoose");
const Role = require("./src/models/role.models");
const { allPermissions } = require("./src/constants/permissions");
const connectDb = require("./src/db/db");
require("dotenv").config();

const seedRole = async () => {
  try {
    await connectDb();

    const adminRole = await Role.findOne({ name: "Admin" });
    if (adminRole) {
      console.log("Admin Role already exists");
      process.exit(0);
    }

    await Role.create({
      name: "Admin",
      Permissions: allPermissions,
    });

    console.log("Admin role successfully created");

    process.exit(0);
  } catch (error) {
    console.log("Error creating admin role", error);
    process.exit(1);
  }
};

seedRole();
