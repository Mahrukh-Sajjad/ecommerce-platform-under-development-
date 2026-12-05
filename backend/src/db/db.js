const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected");
    console.log("Mongo Host:", mongoose.connection.host);
    console.log("Database:", mongoose.connection.name);
  } catch (error) {
    console.log("Database connection error", error.message);
  }
};

module.exports = connectDB;
