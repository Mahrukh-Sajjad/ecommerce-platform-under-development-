const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const userRoutes = require("./routes/user.routes");
const adminRoutes = require("./routes/admin/admin.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
//attach io to the request
app.use((req, res, next) => {
  req.io = req.app.get("io");
  next();
});

app.use("/api/v1/user", userRoutes);
//admin routes
app.use("/api/v1/admin", adminRoutes);
module.exports = app;
