//
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";

const CategoryActionForm = () => {
  const {
    dashUser,
    setDashUser,
    isMenuOpen,
    setIsMenuOpen,
    actionFormMode,
    selectedData,
  } = useOutletContext();

  const navigate = useNavigate();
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
    if (actionFormMode === "edit" && selectedData) {
      reset({
        ...selectedData,
        isActive: selectedData.isActive ?? false,
      });
    }
  }, [actionFormMode, selectedData, reset]);

  const permissions = dashUser?.role?.Permissions || [];

  const requiredPermission =
    actionFormMode === "add" ? "category.create" : "category.update";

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

      // Append image only if a new image is selected
      if (data.image?.[0]) {
        formData.append("image", data.image[0]);
      }

      formData.append("name", data.name);
      formData.append("description", data.description || "");
      formData.append("isActive", data.isActive);
      formData.append("sortOrder", data.sortOrder);

      if (actionFormMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/v1/admin/createCategory",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      } else {
        response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateCategory/${selectedData._id}`,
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
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const fields = [
    {
      key: "name",
      label: "Category Name",
      type: "text",
      placeholder: "Enter category name",
    },
    {
      key: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter category description",
    },
    {
      key: "isActive",
      label: "Status",
      type: "checkbox",
    },
    {
      key: "sortOrder",
      label: "Sort Order",
      type: "number",
      placeholder: "Enter sort order",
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
          <h1 className="text-xl font-semibold mb-4">Categories</h1>

          <div className="flex flex-col md:flex-row gap-6">
            {/* LEFT: Image */}
            <div className="w-full md:w-56 shrink-0 flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Image</label>

              {actionFormMode === "edit" && (
                <div className="w-full aspect-square rounded-lg border border-gray-300 bg-gray-100 overflow-hidden flex items-center justify-center">
                  {selectedData?.image?.url ? (
                    <img
                      src={selectedData.image.url}
                      alt="Category Image"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-gray-400">No image</span>
                  )}
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                {...register("image", {
                  required: actionFormMode === "add",
                })}
                className="border border-gray-300 rounded-lg w-full p-1 outline-none focus:border-green-700 text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 file:cursor-pointer"
              />
            </div>

            {/* RIGHT: Category fields */}
            <div className="flex-1 flex flex-col gap-3">
              {fields.map((field) => (
                <div key={field.key} className="flex flex-col gap-1">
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
                  ) : field.type === "checkbox" ? (
                    <input
                      type="checkbox"
                      {...register(field.key)}
                      className="w-4 h-4 accent-green-700"
                    />
                  ) : (
                    <input
                      type={field.type}
                      {...register(field.key, {
                        valueAsNumber: field.type === "number",
                      })}
                      placeholder={field.placeholder}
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

export default CategoryActionForm;
