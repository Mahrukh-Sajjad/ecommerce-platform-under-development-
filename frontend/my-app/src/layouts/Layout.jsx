import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import React from "react";
import { useState } from "react";

const Layout = () => {
  const [activeSection, setActiveSection] = useState("products");
  const [dashUser, setDashUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [actionFormMode, setActionFormMode] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedData, setSelectedData] = useState(null);
  const [roles, setRoles] = useState([]);
  const [orders, setOrders] = useState([]);
  const [allPermissions, setAllPermissions] = useState([]);

  return (
    <div className="flex">
      <div
        className={`sidebar h-screen md:sticky top-0 left-0 lg:w-[20%] md:w-[10%] md:block  ${
          isMenuOpen ? "fixed inset-y-0 left-0 z-50 w-64 " : "hidden"
        }`}
      >
        <Sidebar
          className="height: 100vh"
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          setDashUser={setDashUser}
          dashUser={dashUser}
        />
      </div>
      <div className="flex-1 min-w-0">
        <Outlet
          context={{
            activeSection,
            setActiveSection,
            dashUser,
            setDashUser,
            isMenuOpen,
            setIsMenuOpen,
            actionFormMode,
            setActionFormMode,
            products,
            setProducts,
            categories,
            setCategories,
            users,
            setUsers,
            selectedData,
            setSelectedData,
            roles,
            setRoles,
            orders,
            setOrders,
            allPermissions,
            setAllPermissions,
          }}
        />
      </div>
    </div>
  );
};

export default Layout;
