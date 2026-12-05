import React, { useState, useEffect } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import DashboardContent from "../components/dashboard/DashboardContent";
import { Menu, X } from "lucide-react";
import "./Dashboard.css";
import axios from "axios";
import { useOutletContext } from "react-router-dom";

const Dashboard = () => {
  const {
    activeSection,
    setActiveSection,
    setDashUser,
    dashUser,
    isMenuOpen,
    setIsMenuOpen,
  } = useOutletContext();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("adminToken");
      const response = await axios.get(
        "http://localhost:3000/api/v1/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(response.data.admin);
      setDashUser(response.data.admin);
    };
    fetchDashboard();
  }, []);
  return (
    <div className="dashboard min-h-screen">
      {/* <div
        className={`sidebar  lg:w-[20%] md:w-[10%] md:block  ${
          isMenuOpen ? "fixed inset-y-0 left-0 z-50 w-64 " : "hidden"
        }`}
      >
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          dashUser={dashUser}
        />
      </div> */}
      <div className="content min-w-0 p-4 sm:p-7 ">
        <button
          className={`md:hidden  relative z-60 ${
            isMenuOpen ? "left-48" : "left-4"
          }`}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
          }}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        <DashboardContent
          activeSection={activeSection}
          className="w-[80%] min-h-screen"
        />
      </div>
    </div>
  );
};

export default Dashboard;
