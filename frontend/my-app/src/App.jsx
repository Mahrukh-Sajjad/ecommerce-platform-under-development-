import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer, toast } from "react-toastify";

const App = () => {
  return (
    <div>
      <AppRoutes />

      <ToastContainer position="top-center" autoClose={5000} theme="colored" />
    </div>
  );
};

export default App;
