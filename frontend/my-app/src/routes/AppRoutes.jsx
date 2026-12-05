import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/authentication/Login";
import Verify from "../pages/authentication/Verify";
import Dashboard from "../pages/Dashboard";
import ForgetPass from "../pages/authentication/ForgetPass";
import ResetPass from "../pages/authentication/ResetPass";
import ChangePass from "../pages/authentication/ChangePass";
// import ActionForm from "../pages/ActionForm";
import Layout from "../layouts/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicRoutes from "../components/PublicRoutes";
import ProductActionForm from "../pages/ProductActionForm";
import CategoryActionForm from "../pages/CategoryActionForm";
import UserActionForm from "../pages/UsersActionForm";
import RoleActionForm from "../pages/RoleActionForm";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Default routes */}
      <Route
        path="/"
        element={
          localStorage.getItem("adminToken") ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/*Authentication routes*/}

      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/forgetPass" element={<ForgetPass />} />
      <Route path="/resetPass" element={<ResetPass />} />
      <Route path="/changePass" element={<ChangePass />} />

      {/*Admin Routes*/}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/productActionForm" element={<ProductActionForm />} />
          <Route path="/categoryActionForm" element={<CategoryActionForm />} />
          <Route path="/usersActionForm" element={<UserActionForm />} />
          <Route path="/roleActionForm" element={<RoleActionForm />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
