const dotenv = require("dotenv");
const connectDb = require("./src/db/db");
const adminUser = require("./src/models/adminUser.models");
const bcrypt = require("bcrypt");
const Role = require("./src/models/role.models");

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDb();
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASS, 10);
    const adminRole = await Role.findOne({ name: "Admin" });
    const adminId = adminRole._id;
    await adminUser.create({
      name: "Admin",
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: adminId,
    });
    console.log("Admin created successfully");
    process.exit();
  } catch (error) {
    console.log("error:", error);
    process.exit(1);
  }
};

createAdmin();
