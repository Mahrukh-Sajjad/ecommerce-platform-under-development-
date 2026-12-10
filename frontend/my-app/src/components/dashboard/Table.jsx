import React, { useState, useEffect } from "react";
import { Eye, Pencil, Trash2, RefreshCw, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";

import axios from "axios";
import { IoTerminalSharp } from "react-icons/io5";
import { useForm } from "react-hook-form";

const Table = ({
  title,
  columns,
  data = [],
  actions,

  userCount,
  setUserCount,
  productsCount,
  setProductsCount,
  ordersCount,
  setOrdersCount,
  actionFormMode,
  setActionFormMode,
  selectedData,
  setSelectedData,
}) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [updateStatus, setUpdateStatus] = useState(false);
  const [status, setStatus] = useState(null);
  const [searchedRecord, setSearchedRecord] = useState(null);

  const [openDelDialog, setOpenDelDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const displayedData = searchedRecord
    ? searchedRecord
    : data.slice(startIndex, startIndex + itemsPerPage);

  const statusArray = [
    { key: "pending", label: "Pending" },
    { key: "confirmed", label: "Confirmed" },
    { key: "shipped", label: "Shipped" },
    { key: "outForDelivery", label: "Out for Delivery" },
    { key: "delivered", label: "Delivered" },
    { key: "cancelled", label: "Cancelled" },
  ];

  const {
    products,
    setProducts,
    activeSection,
    setActiveSection,
    setCategories,
    setUsers,
    roles,
    setRoles,
    orders,
    setOrders,
    dashUser,
  } = useOutletContext();
  const permissionMap = {
    products: "product",
    categories: "category",
    orders: "orders",
    users: "users",
    roles: "roles",
  };
  const permissions = dashUser?.role?.Permissions || [];
  const prefix = permissionMap[activeSection];

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };

  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  const {
    register: register2,
    handleSubmit: handleSubmit2,
    reset: reset2,
  } = useForm();
  const statusSubmitHandler = (data, id) => {
    const updateOrderStatus = async () => {
      try {
        const token = localStorage.getItem("adminToken");

        const response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateOrderStatus/${id}`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        console.log(response.data);
        if (response.data.success === true) {
          setUpdateStatus(false);
          setOrders((prevOrders) =>
            prevOrders.map((order) =>
              order._id === response.data.order._id
                ? response.data.order
                : order,
            ),
          );

          setStatus(response.data.order);
        }
      } catch (error) {
        console.log(
          "Update Order Status Error:",
          error.response?.data?.message || error.message,
        );
      }
    };
    updateOrderStatus();
  };
  useEffect(() => {
    setCurrentPage(1);
  }, [activeSection]);

  const addHandler = () => {
    setActionFormMode("add");
    setSelectedData(null);
    if (activeSection === "products") {
      navigate("/productActionForm");
    } else if (activeSection === "categories") {
      navigate("/categoryActionForm");
    } else if (activeSection === "users") {
      navigate("/usersActionForm");
    } else if (activeSection === "roles") {
      navigate("/roleActionForm");
    }

    // navigate("/actionform");
  };
  const editHandler = (item) => {
    setSelectedData(item);
    setActionFormMode("edit");
    if (activeSection === "products") {
      navigate("/productActionForm");
    } else if (activeSection === "categories") {
      navigate("/categoryActionForm");
    } else if (activeSection === "users") {
      navigate("/usersActionForm");
    } else if (activeSection === "roles") {
      navigate("/roleActionForm");
    }
  };
  const deleteHandler = async (id) => {
    if (activeSection === "products") {
      try {
        console.log("delete id", id);
        const response = await axios.delete(
          `http://localhost:3000/api/v1/admin/deleteProduct/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );
        if (response?.data?.success === true) {
          toast.success(response?.data?.message);
          setProducts((prevProducts) =>
            prevProducts.filter((product) => product._id !== id),
          );
        }
      } catch (error) {
        console.log("Error:", error);
        console.log("Response Data:", error.response?.data);
      }
    } else if (activeSection === "categories") {
      try {
        const response = await axios.delete(
          `http://localhost:3000/api/v1/admin/deleteCategory/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );

        if (response.data.success) {
          toast.success(response.data.message);
          setCategories((prevCategories) =>
            prevCategories.filter((category) => category._id !== id),
          );
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    } else if (activeSection === "users") {
      try {
        const response = await axios.delete(
          `http://localhost:3000/api/v1/admin/deleteUser/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );

        if (response.data.success) {
          toast.success(response.data.message);
          setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    } else if (activeSection === "roles") {
      try {
        const response = await axios.delete(
          `http://localhost:3000/api/v1/admin/deleteRole/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          },
        );

        if (response.data.success) {
          toast.success(response.data.message);
          setRoles((prev) => prev.filter((role) => role._id !== id));
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    setOpenDelDialog(false);
    setSelectedData(null);
  };
  const searchConfig = {
    products: "name",
    users: "email",
    categories: "name",
    orders: "email",
    roles: "name",
  };

  const searchHandler = (data1) => {
    const searchField = searchConfig[activeSection];
    const searchValue = data1.value.trim();
    if (activeSection === "orders") {
      const record = data.filter(
        (item) => item.user.email === searchValue.toLowerCase(),
      );
      console.log(record);
      setSearchedRecord(record);
      reset2();
    } else {
      const arr = [];
      const record = data.find(
        (item) =>
          item[searchField]?.toLowerCase() === searchValue.toLowerCase(),
      );
      arr.push(record);
      setSearchedRecord(arr);
      reset2();
    }
  };

  console.log(searchedRecord);

  return (
    <>
      <div className="bg-white w-full max-w-full p-4 sm:p-6 rounded border">
        <div className="w-full min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="font-semibold text-[22px] shrink-0">{title}</h1>
            <div className="flex flex-wrap items-center gap-2 sm:gap-5">
              <form
                className="relative w-full sm:w-auto"
                onSubmit={handleSubmit2(searchHandler)}
              >
                <input
                  type="text"
                  {...register2("value")}
                  className="border p-1 pr-8 text-xs rounded w-full sm:w-[250px] "
                  placeholder={`Enter ${searchConfig[activeSection]}`}
                />

                <button
                  type="submit"
                  className="text-gray-400 absolute right-2 top-1.5"
                >
                  <ArrowRight size={17} />
                </button>
              </form>
              {searchedRecord && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchedRecord(null);
                    reset2();
                  }}
                  className="text-sm text-blue-600 hover:underline shrink-0"
                >
                  Show All Records
                </button>
              )}

              {actions.includes("add") && hasPermission(`${prefix}.create`) && (
                <button
                  className="w-[80px] h-[29px] shrink-0 border border-green-600 bg-green-100 rounded text-[14px] p-1 text-green-800 hover:bg-green-200"
                  onClick={addHandler}
                >
                  Add
                </button>
              )}
            </div>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] mt-7 border-0 ">
              <thead>
                <tr className="w-full">
                  {columns
                    .filter(
                      (column) =>
                        column.key !== "description" && column.key !== "phone",
                    )
                    .map((column) => (
                      <th
                        key={column.key}
                        className="p-3 text-left border text-[14px] text-gray-500"
                      >
                        {column.label}
                      </th>
                    ))}

                  <th className="p-3 text-left border text-[14px] text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {displayedData.map((item, index) => (
                  <tr key={item._id || index} className="w-full border-0  ">
                    {columns
                      .filter(
                        (column) =>
                          column.key !== "description" &&
                          column.key !== "phone",
                      )
                      .map((column) => (
                        <td
                          key={column.key}
                          className="p-3  text-[14px] border "
                        >
                          {column.key === "Permissions" ? (
                            <button
                              className="border border-green-600 bg-green-100 text-green-800 rounded px-3 py-1 hover:bg-green-200"
                              onClick={() => setSelectedRole(item)}
                            >
                              View Permissions
                            </button>
                          ) : column.key === "category" ? (
                            <div className="flex items-center gap-2">
                              <span>{item.category?.name || "-"}</span>

                              {item.category && !item.category?.isActive && (
                                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                  inactive
                                </span>
                              )}
                            </div>
                          ) : column.key === "user" ? (
                            item.user?.name || "-"
                          ) : column.key === "items" ? (
                            item.items
                              ?.map(
                                (orderItem) =>
                                  `${orderItem.product?.name || "Unknown"} (x${orderItem.quantity})`,
                              )
                              .join(", ") || "-"
                          ) : column.key === "status" &&
                            activeSection === "products" ? (
                            <div
                              className={`${
                                item.status === "active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              } text-xs font-medium px-2 py-1 rounded-full flex items-center justify-center`}
                            >
                              {item.status === "active" ? "Active" : "Inactive"}
                            </div>
                          ) : // item.status || "-"
                          column.key === "image" ? (
                            <img
                              src={item.image.url}
                              alt=""
                              className="w-12 h-12"
                            />
                          ) : column.key === "category" ? (
                            String(item.category?.name)
                          ) : column.key === "role" ? (
                            String(item.role?.name)
                          ) : activeSection === "categories" &&
                            column.key === "isActive" ? (
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded-full ${
                                item.isActive
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {item.isActive ? "Active" : "Inactive"}
                            </span>
                          ) : column.key === "paymentMethod" ? (
                            <div
                              className={`text-xs font-medium px-2 py-1 rounded-full flex items-center justify-center ${item.paymentMethod === "cod" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
                            >
                              {item.paymentMethod.toUpperCase()}
                            </div>
                          ) : column.key === "status" &&
                            activeSection === "orders" ? (
                            <div
                              className={`text-xs font-medium px-3 py-1 rounded-full flex items-center justify-center whitespace-nowrap ${
                                item.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : item.status === "confirmed"
                                    ? "bg-blue-100 text-blue-700"
                                    : item.status === "shipped"
                                      ? "bg-indigo-100 text-indigo-700"
                                      : item.status === "outForDelivery"
                                        ? "bg-purple-100 text-purple-700"
                                        : item.status === "delivered"
                                          ? "bg-green-100 text-green-700"
                                          : item.status === "cancelled"
                                            ? "bg-red-100 text-red-700"
                                            : ""
                              }`}
                            >
                              {item.status === "outForDelivery"
                                ? "Out For Delivery"
                                : item.status.charAt(0).toUpperCase() +
                                  item.status.slice(1)}
                            </div>
                          ) : column.type === "date" && item[column.key] ? (
                            new Date(item[column.key]).toLocaleDateString(
                              "en-GB",
                            )
                          ) : column.type === "date" ? (
                            "-"
                          ) : column.key === "paymentStatus" ? (
                            <div
                              className={`text-xs font-medium px-2 py-1 rounded-full flex items-center justify-center ${item.paymentStatus === "pending" ? "bg-yellow-100 text-yellow-700" : item.paymentStatus === "paid" ? "bg-green-100 text-green-700" : item.paymentStatus === "failed" ? "bg-red-100 text-red-700" : ""}`}
                            >
                              {item.paymentStatus.toUpperCase()}
                            </div>
                          ) : item[column.key] !== undefined ? (
                            String(item[column.key])
                          ) : (
                            "-"
                          )}
                        </td>
                      ))}

                    <td className="  border  text-center">
                      {actions.includes("view") &&
                        activeSection !== "roles" &&
                        hasPermission(`${prefix}.viewById`) && (
                          <button
                            className="mr-2 border rounded bg-blue-100 text-blue-600 p-1"
                            onClick={() => setSelectedItem(item)}
                          >
                            <Eye size={18} />
                          </button>
                        )}

                      {actions.includes("edit") &&
                        hasPermission(`${prefix}.edit`) && (
                          <button
                            className="mr-2 border rounded bg-amber-100 text-amber-700 p-1"
                            onClick={() => editHandler(item)}
                          >
                            <Pencil size={18} />
                          </button>
                        )}

                      {actions.includes("delete") &&
                        hasPermission(`${prefix}.delete`) &&
                        item.role?.name !== "Admin" && (
                          <button
                            className="border rounded text-red-600 p-1 bg-red-100"
                            onClick={() => {
                              setOpenDelDialog(!openDelDialog);
                              setSelectedData(item);
                            }}
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      {activeSection === "orders" &&
                        hasPermission(`${prefix}.updateStatus`) && (
                          <button
                            className="border rounded bg-green-100 text-green-700  p-1"
                            onClick={() => {
                              setUpdateStatus(true);
                              setStatus(item);
                            }}
                          >
                            <RefreshCw size={18} />
                          </button>
                        )}
                    </td>
                  </tr>
                ))}

                {data.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="p-4 text-center text-gray-500"
                    >
                      No data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="flex flex-wrap justify-center items-center gap-3 mt-5">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-2 py-1 border rounded disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-2 py-1 border rounded disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Role Permissions Dialog */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-white">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="font-semibold text-xl">Role Permissions</h2>

              <button
                onClick={() => setSelectedRole(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                &times;
              </button>
            </div>

            <div className="p-5">
              <p className="text-gray-500 mb-2 text-sm">Role Name</p>
              <h3 className="text-lg font-medium">{selectedRole.name}</h3>

              <p className="mt-4 mb-2 text-sm text-gray-500">Permissions</p>

              <div className="flex flex-wrap gap-2">
                {(selectedRole.Permissions || []).map((permission) => (
                  <span
                    key={permission}
                    className="rounded bg-green-100 px-3 py-1 text-sm text-green-800"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Dialog */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl">
            <div className="flex justify-between items-center border-b p-5">
              <h2 className="text-xl font-semibold">View Details</h2>

              <button
                onClick={() => setSelectedItem(null)}
                className="text-xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>

            <div className="p-5">
              <div className="flex flex-wrap gap-4">
                {columns.map((column) => (
                  <div
                    className={
                      column.key === "image" ? "w-full" : "w-full sm:w-[48%]"
                    }
                    key={column.key}
                  >
                    <p className="text-sm text-gray-500">{column.label}</p>

                    <p className="font-medium text-gray-800">
                      {column.key === "user"
                        ? selectedItem.user?.name || "-"
                        : column.key === "items"
                          ? selectedItem.items
                              ?.map(
                                (orderItem) =>
                                  `${orderItem.product?.name || "Unknown"} (x${orderItem.quantity})`,
                              )
                              .join(", ") || "-"
                          : selectedItem[column.key] !== undefined
                            ? String(selectedItem[column.key])
                            : "-"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* update status dialig */}
      {updateStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl">
            <div className="flex justify-between items-center border-b p-5">
              <h2 className="text-xl font-semibold">Update Order Status</h2>

              <button
                onClick={() => setUpdateStatus(false)}
                className="text-xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>
            <div className="p-5">
              <p className="text-base font-medium mb-1 ">Current Status</p>
              <p className="text-sm bg-red-200 border border-red-500 w-fit flex items-center justify-center  rounded-xl p-2">
                {status.status}
              </p>
            </div>{" "}
            <form
              className="p-5 flex flex-col gap-4"
              onSubmit={handleSubmit((data) => {
                statusSubmitHandler(data, status._id);
              })}
            >
              <p className="text-base font-medium mb-1 ">New Status</p>
              <select
                className="w-full max-w-xs outline-0 border border-gray-600 text-sm p-2"
                {...register("status")}
              >
                <option value=" ">Select Status</option>
                {statusArray.map((statusItem) => (
                  <option value={statusItem.key} key={statusItem.key}>
                    {statusItem.label}
                  </option>
                ))}
              </select>
              <button
                className="bg-green-600 w-full max-w-xs rounded text-white p-1 text-sm"
                type="submit"
              >
                Update Status
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Box */}
      {openDelDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-sm max-h-[90vh] overflow-y-auto shadow-lg">
            <h2 className="text-xl font-semibold mb-3">Confirm Delete</h2>

            <p className="text-gray-500 mb-6">
              Are you sure you want to delete this item? This action cannot be
              undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setOpenDelDialog(false);
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setOpenDelDialog(!openDelDialog);
                  deleteHandler(selectedData._id);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Table;
