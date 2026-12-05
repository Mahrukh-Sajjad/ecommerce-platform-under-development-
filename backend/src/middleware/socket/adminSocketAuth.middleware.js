const jwt = require("jsonwebtoken");

const adminSocketAuth = (socket, next) => {
  console.log("Received auth:", socket.handshake.auth);
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error("Admin authentication required"));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.roleId) {
      return next(new Error("Admin role required"));
    }
    socket.admin = decoded.userId;
    socket.roleId = decoded.roleId;
    next();
  } catch (error) {
    return next(new Error("Invalid or expired admin token"));
  }
};

module.exports = adminSocketAuth;
