import { io } from "socket.io-client";

const token = localStorage.getItem("adminToken");

const socket = io("http://localhost:3000", {
  auth: {
    token: token,
  },
});
socket.on("connect_error", (error) => {
  console.log("Socket connection error:", error.message);
});

socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
});

export default socket;
