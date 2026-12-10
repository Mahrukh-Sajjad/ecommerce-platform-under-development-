import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";
import { ImGift } from "react-icons/im";

const ProductActionForm = () => {
  const {
    dashUser,
    setDashUser,
    isMenuOpen,
    setIsMenuOpen,
    actionFormMode,
    selectedData,
  } = useOutletContext();

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [permissionsLoaded, setPermissionsLoaded] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/admin/dashboard",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setDashUser(response.data.admin);
        setPermissionsLoaded(true);
      } catch (error) {
        console.log(error);
        navigate("/dashboard", { replace: true });
      }
    };

    fetchDashboard();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/admin/getAllCategories",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setCategories(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (actionFormMode === "edit" && selectedData) {
      reset({
        ...selectedData,
        category: selectedData.category?._id || selectedData.category,
      });
    }
  }, [actionFormMode, selectedData, reset]);

  const permissions = dashUser?.role?.Permissions || [];

  const requiredPermission =
    actionFormMode === "add" ? "product.create" : "product.edit";

  const hasPermission = permissions.includes(requiredPermission);

  useEffect(() => {
    if (!permissionsLoaded) return;

    if (
      (actionFormMode !== "add" && actionFormMode !== "edit") ||
      !hasPermission
    ) {
      navigate("/dashboard", { replace: true });
    }
  }, [permissionsLoaded, actionFormMode, hasPermission]);

  const submitHandler = async (data) => {
    try {
      let response;

      const formData = new FormData();

      // Image selected hai toh hi append karo
      if (data.image?.[0]) {
        formData.append("image", data.image[0]);
      }

      formData.append("name", data.name);
      formData.append("category", data.category);
      formData.append("price", data.price);
      formData.append("stock", data.stock);
      formData.append("status", data.status);
      formData.append("description", data.description);

      if (actionFormMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/v1/admin/createProduct",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      } else {
        response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateProduct/${selectedData._id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      );
    }
  };

  const fields = [
    {
      key: "image",
      label: "Image",
      type: "text",
      placeholder: "Enter image URL",
    },
    {
      key: "name",
      label: "Product Name",
      type: "text",
      placeholder: "Enter product name",
    },
    {
      key: "category",
      label: "Category",
      type: "select",
      placeholder: "Select a category",
    },
    {
      key: "price",
      label: "Price",
      type: "number",
      placeholder: "Enter product price",
    },
    {
      key: "stock",
      label: "Stock",
      type: "number",
      placeholder: "Enter available stock",
    },
    {
      key: "status",
      label: "Status",
      type: "select",
      placeholder: "Select product status",
    },
    {
      key: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter product description",
    },
  ];

  return (
    <div className="w-full mt-20">
      <button
        className={`md:hidden relative z-60 ${
          isMenuOpen ? "left-48" : "left-4"
        }`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div className="actionForm flex items-start justify-center px-3 pb-8">
        <form
          className="bg-white w-full max-w-[760px] rounded-lg p-5"
          onSubmit={handleSubmit(submitHandler)}
        >
          <h1 className="text-xl font-semibold mb-4">Products</h1>

          <div className="flex flex-col md:flex-row gap-6">
            {/* LEFT: image */}
            <div className="w-full md:w-56 shrink-0 flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Image</label>

              {actionFormMode === "edit" && (
                <div className="w-full aspect-square rounded-lg border border-gray-300 bg-gray-100 overflow-hidden flex items-center  justify-center ">
                  {actionFormMode == "edit" && selectedData?.image ? (
                    <img
                      src={selectedData.image.url}
                      alt="Product Image"
                      className=" w-full h-full object-cover "
                    />
                  ) : (
                    <span className="text-xs text-gray-400">No image</span>
                  )}
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                {...register("image", { required: true })}
                className="border border-gray-300 rounded-lg w-full p-1 outline-none focus:border-green-700 text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 file:cursor-pointer"
              />
            </div>

            {/* RIGHT: fields */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
              {fields
                .filter((field) => field.key !== "image")
                .map((field) => (
                  <div
                    key={field.key}
                    className={`flex flex-col gap-1 ${
                      field.key === "name" || field.type === "textarea"
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <label className="text-sm font-medium text-gray-700">
                      {field.label}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        {...register(field.key)}
                        placeholder={field.placeholder}
                        rows={3}
                        className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700 resize-none"
                      />
                    ) : field.key === "category" ? (
                      <select
                        {...register(field.key)}
                        className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
                      >
                        <option value="" disabled>
                          {field.placeholder}
                        </option>

                        {categories.map((category) => (
                          <option
                            key={category._id}
                            value={category._id}
                            disabled={category.isActive === false}
                          >
                            {category.name}
                          </option>
                        ))}
                      </select>
                    ) : field.key === "status" ? (
                      <select
                        {...register(field.key)}
                        className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
                      >
                        <option value="" disabled>
                          {field.placeholder}
                        </option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        {...register(field.key)}
                        className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
                      />
                    )}
                  </div>
                ))}
            </div>
          </div>

          <div className="flex justify-end mt-5">
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg"
            >
              {actionFormMode === "add" ? "Add" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductActionForm;
