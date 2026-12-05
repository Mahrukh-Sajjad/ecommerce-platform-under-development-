import React, { useState } from "react";
import logo from "../../assets/logo.png";
import product from "../../assets/icons/product.png";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  LogOut,
  LayoutGrid,
  ShoppingCart,
  Users,
  ShieldCheck,
  Package,
  KeyRound,
} from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection, dashUser }) => {
  console.log(dashUser);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };
  const [loggingOut, setLoggingOut] = useState(false);
  const permissions = dashUser?.role?.Permissions || [];

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };

  const changePasswordHandler = () => {
    navigate("/changePass");
  };

  return (
    <div className="bg-white md:min-h-screen  sm:min-h-screen   h-screen h-full flex flex-col gap-4 relative">
      <div className="logo flex items-center gap-1 p-6">
        <img src={logo} alt="" />
        <h1 className="font-bold text-lg lg:block md:hidden  ">Dashboard</h1>
      </div>

      <div className="links ">
        {hasPermission("product.view") && (
          <div className="btn text-gray-600 p-2">
            <button
              className={`flex items-center sm:justify-between md:justify-center lg:justify-between w-full border rounded p-3 ${
                activeSection === "products"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setActiveSection("products")}
            >
              <span className="flex gap-2">
                <Package size={25} />
                <span className="md:hidden lg:block">Products</span>
              </span>
              <ChevronRight className="md:hidden lg:block" />
            </button>
          </div>
        )}
        {hasPermission("category.view") && (
          <div className="btn text-gray-600 p-2">
            <button
              className={`flex items-center sm:justify-between md:justify-center lg:justify-between w-full border rounded p-3 ${
                activeSection === "categories"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setActiveSection("categories")}
            >
              <span className="flex gap-2 ">
                <LayoutGrid size={25} />
                <span className="md:hidden lg:block">Categories</span>
              </span>
              <ChevronRight className="md:hidden lg:block" />
            </button>
          </div>
        )}

        {hasPermission("orders.view") && (
          <div className="btn text-gray-600 p-2">
            <button
              className={`flex items-center sm:justify-between md:justify-center lg:justify-between w-full border rounded p-3 ${
                activeSection === "orders"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setActiveSection("orders")}
            >
              <span className="flex gap-2">
                <ShoppingCart size={25} />
                <span className="md:hidden lg:block">Orders</span>
              </span>
              <ChevronRight className="md:hidden lg:block" />
            </button>
          </div>
        )}

        {hasPermission("users.view") && (
          <div className="btn text-gray-600 p-2">
            <button
              className={`flex items-center sm:justify-between md:justify-center lg:justify-between w-full border rounded p-3 ${
                activeSection === "users"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setActiveSection("users")}
            >
              <span className="flex gap-2">
                <Users size={25} />
                <span className="md:hidden lg:block">Users</span>
              </span>
              <ChevronRight className="md:hidden lg:block" />
            </button>
          </div>
        )}

        {hasPermission("roles.view") && (
          <div className="btn text-gray-600 p-2">
            <button
              className={`flex items-center sm:justify-between md:justify-center lg:justify-between w-full border rounded p-3 ${
                activeSection === "roles"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600"
              }`}
              onClick={() => setActiveSection("roles")}
            >
              <span className="flex gap-2">
                <ShieldCheck size={25} />
                <span className="md:hidden lg:block">Roles</span>
              </span>
              <ChevronRight className="md:hidden lg:block" />
            </button>
          </div>
        )}
      </div>
      <div
        className={`absolute bottom-0 left-0 p-4 flex items-center
    md:justify-center lg:justify-between justify-between
    w-full
    ${loggingOut ? "bg-red-100 text-red-600" : "hover:bg-gray-200"}`}
      >
        <div className="Role  md:hidden lg:block">
          <p className="text-sm ">{dashUser?.role.name}</p>
          <p className="text-xs text-gray-500 md:hidden lg:inline-block">
            {dashUser?.name}
          </p>
        </div>
        <div className="flex gap-3 ">
          <button onClick={changePasswordHandler}>
            {" "}
            <KeyRound
              size={25}
              className="border lg:text-gray-500 p-1 rounded"
            />
          </button>
          <button
            onClick={() => {
              setLoggingOut(true);
              handleLogout();
            }}
          >
            <LogOut
              size={25}
              className=" lg:text-gray-500 border p-1 rounded"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
