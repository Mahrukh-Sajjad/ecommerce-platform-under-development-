require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./src/app");
const connectDB = require("./src/db/db");
const { buildPermissionsMap } = require("./src/constants/permissions");
const adminSocketAuth = require("./src/middleware/socket/adminSocketAuth.middleware");

const startServer = async () => {
  try {
    await connectDB();

    await buildPermissionsMap();

    //create http server
    const server = http.createServer(app);

    //create socket io server
    const io = new Server(server, {
      cors: {
        origin: [
          "http://localhost:5173",
          "http://localhost:5175",
          "http://localhost:5174",
        ],
        credentials: true,
      },
    });

    app.set("io", io);
    io.engine.on("connection_error", (err) => {
      console.log("Code:", err.code);
      console.log("Message:", err.message);
      console.log("Context:", err.context);
    });

    io.use(adminSocketAuth);
    // Socket.IO connection
    io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
      });
    });

    server.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  } catch (error) {
    console.error("Server startup failed:", error);
  }
};

startServer();
