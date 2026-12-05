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
      reset(selectedData);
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

      if (actionFormMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/v1/admin/createCategory",
          data,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
      } else {
        response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateCategory/${selectedData._id}`,
          data,
          {
            headers: { Authorization: `Bearer ${token}` },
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
      key: "image",
      label: "Image",
      type: "text",
      placeholder: "Enter image URL",
    },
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

      <div className="actionForm flex items-center justify-center h-[90%]">
        <form
          className="bg-white w-full max-w-[600px] rounded-lg p-3"
          onSubmit={handleSubmit(submitHandler)}
        >
          <h1 className="text-xl font-semibold mb-2">Categories</h1>

          <div className="flex flex-wrap gap-2">
            {fields.map((field) => (
              <div
                key={field.key}
                className={`flex flex-col gap-2 ${
                  field.type === "textarea"
                    ? "w-full"
                    : "w-full md:w-[calc(50%-8px)]"
                }`}
              >
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    {...register(field.key)}
                    placeholder={field.placeholder}
                    rows={2}
                    className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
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

          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg mt-4"
          >
            {actionFormMode === "add" ? "Add" : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CategoryActionForm;
