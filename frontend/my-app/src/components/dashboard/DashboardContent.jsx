import React, { useEffect, useState } from "react";
import { Users, Package, ShoppingCart } from "lucide-react";
import Table from "./Table";
import tableConfig from "../../config/table.config";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import socket from "../../socket";

const DashboardContent = () => {
  const {
    actionFormMode,
    setActionFormMode,
    products,
    setProducts,
    activeSection,
    setActiveSection,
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
  } = useOutletContext();
  const currentConfig = tableConfig[activeSection];
  let currentData;
  if (activeSection === "products") {
    currentData = products;
  } else if (activeSection === "categories") {
    currentData = categories;
  } else if (activeSection === "users") {
    currentData = users;
  } else if (activeSection === "roles") {
    currentData = roles;
  } else if (activeSection === "orders") {
    currentData = orders;
  }

  const [userCount, setUserCount] = useState(null);
  const [productsCount, setProductsCount] = useState(null);
  const [ordersCount, setOrdersCount] = useState(null);

  useEffect(() => {
    if (activeSection === "products") {
      const fetchProducts = async () => {
        try {
          const token = localStorage.getItem("adminToken");
          const response = await axios.get(
            "http://localhost:3000/api/v1/admin/getAllProducts",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );
          setProducts(response.data.products);
        } catch (error) {
          console.log(error);
        }
      };
      fetchProducts();
    } else if (activeSection === "categories") {
      const fetchCategories = async () => {
        try {
          const token = localStorage.getItem("adminToken");
          const response = await axios.get(
            "http://localhost:3000/api/v1/admin/getAllCategories",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );
          setCategories(response.data.data);
          console.log(categories);
        } catch (error) {
          console.log(error);
        }
      };
      fetchCategories();
    } else if (activeSection === "users") {
      const fetchUsers = async () => {
        try {
          const token = localStorage.getItem("adminToken");
          const response = await axios.get(
            "http://localhost:3000/api/v1/admin/viewAllUser",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          setUsers(response.data.users);
        } catch (error) {
          console.log(error);
        }
      };
      fetchUsers();
    } else if (activeSection === "roles") {
      const fetchRoles = async () => {
        try {
          const token = localStorage.getItem("adminToken");

          const response = await axios.get(
            "http://localhost:3000/api/v1/admin/viewRole",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          setRoles(response.data.roles);
        } catch (error) {
          console.log(error);
        }
      };

      fetchRoles();
    } else if (activeSection === "orders") {
      const fetchOrders = async () => {
        const token = localStorage.getItem("adminToken");
        try {
          const res = await axios.get(
            "http://localhost:3000/api/v1/admin/getAllOrders",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          console.log(res.data.orders);
          setOrders(res.data.orders);
        } catch (error) {
          console.log(error.response?.data?.message);
        }
      };
      fetchOrders();
    }
  }, [activeSection]);
  useEffect(() => {
    const fetchCountData = async () => {
      try {
        const token = localStorage.getItem("adminToken");

        const response = await axios.get(
          "http://localhost:3000/api/v1/admin/getAdminStats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setUserCount(response.data.stats.adminUser);
        setProductsCount(response.data.stats.products);
        setOrdersCount(response.data.stats.orders);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCountData();
  }, []);

  useEffect(() => {
    const handleNewOrder = () => {
      console.log("Socket connected:", socket.connected);

      const fetchOrders = async () => {
        const token = localStorage.getItem("adminToken");
        try {
          const res = await axios.get(
            "http://localhost:3000/api/v1/admin/getAllOrders",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          console.log(res.data.orders);
          setOrders(res.data.orders);
        } catch (error) {
          console.log(error.response?.data?.message);
        }
      };

      fetchOrders(); // Orders dobara fetch kar lein
    };

    socket.on("newOrder", handleNewOrder);

    return () => {
      socket.off("newOrder", handleNewOrder);
    };
  }, []);
  return (
    <div className="sm:min-h-screen flex flex-col items-center gap-[40px] w-full ">
      <div className="stats md:bg-[#ffffff]  sm:bg-transparent w-full lg:w-[80%]   mx-auto flex sm:flex-col md:flex-row  justify-between sm:gap-[10px] rounded-md p-6  sm:items-stretch">
        <div className="users  p-4 flex gap-[20px] items-center justify-center flex-1 sm:bg-white md:bg-transparent">
          <div className="circle h-[82px] w-[82px] bg-green rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-black" />
          </div>
          <div className="numbers">
            <p className="text-sm text-[#ACACAC]">Users</p>
            <h1 className="text-3xl font-semibold">{userCount}</h1>
          </div>
        </div>
        <div className="users  p-4 flex gap-[20px] items-center justify-center flex-1 sm:bg-white md:bg-transparent">
          <div className="circle h-[82px] w-[82px] bg-green rounded-full flex items-center justify-center">
            <Package className="w-6 h-6 text-black" />
          </div>
          <div className="numbers">
            <p className="text-sm text-[#ACACAC]">Products</p>
            <h1 className="text-3xl font-semibold">{productsCount}</h1>
          </div>
        </div>
        <div className="users p-4 flex gap-[20px] items-center justify-center flex-1 sm:bg-white md:bg-transparent">
          <div className="circle h-[82px] w-[82px] bg-green rounded-full flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-black" />
          </div>
          <div className="numbers">
            <p className="text-sm text-[#ACACAC]">Orders</p>
            <h1 className="text-3xl font-semibold">{ordersCount}</h1>
          </div>
        </div>
      </div>
      <div className="table w-full  ">
        <Table
          title={currentConfig.title}
          columns={currentConfig.columns}
          data={currentData}
          actions={currentConfig.actions}
          userCount={userCount}
          setUserCount={setUserCount}
          productsCount={productsCount}
          setProductsCount={setProductsCount}
          ordersCount={ordersCount}
          setOrdersCount={setOrdersCount}
          actionFormMode={actionFormMode}
          setActionFormMode={setActionFormMode}
          selectedData={selectedData}
          setSelectedData={setSelectedData}
        />
      </div>
    </div>
  );
};

export default DashboardContent;
