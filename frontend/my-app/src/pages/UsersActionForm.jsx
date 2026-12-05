import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";

const UserActionForm = () => {
  const {
    dashUser,
    setDashUser,
    isMenuOpen,
    setIsMenuOpen,
    actionFormMode,
    selectedData,
    roles,
    setRoles,
  } = useOutletContext();

  const navigate = useNavigate();
  const [permissionsLoaded, setPermissionsLoaded] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const token = localStorage.getItem("adminToken");

  // Fetch dashboard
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

  // Fetch roles
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/admin/viewRole",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setRoles(response.data.roles);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRoles();
  }, []);

  // Populate form
  useEffect(() => {
    if (actionFormMode === "edit" && selectedData) {
      reset({
        ...selectedData,
        role: selectedData.role?._id || selectedData.role,
      });
    }
  }, [actionFormMode, selectedData, reset]);

  // Permission check
  const permissions = dashUser?.role?.Permissions || [];

  const requiredPermission =
    actionFormMode === "add" ? "users.create" : "users.edit";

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

  // Submit
  const submitHandler = async (data) => {
    try {
      let response;

      if (actionFormMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/v1/admin/createUser",
          data,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
      } else {
        response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateUser/${selectedData._id}`,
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
      key: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter user's name",
    },
    {
      key: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter email address",
    },
    {
      key: "phone",
      label: "Phone",
      type: "tel",
      placeholder: "Enter phone number",
    },
    {
      key: "role",
      label: "Role",
      type: "select",
      placeholder: "Select Role",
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
          <h1 className="text-xl font-semibold mb-2">Users</h1>

          <div className="flex flex-wrap gap-2">
            {fields
              .filter(
                (field) =>
                  !(field.key === "email" && actionFormMode === "edit"),
              )
              .map((field) => (
                <div
                  key={field.key}
                  className="flex flex-col gap-2 w-full md:w-[calc(50%-8px)]"
                >
                  <label className="text-sm font-medium text-gray-700">
                    {field.label}
                  </label>

                  {field.type === "select" ? (
                    <select
                      {...register(field.key)}
                      className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
                    >
                      <option value="" disabled>
                        {field.placeholder}
                      </option>

                      {roles.map((role) => (
                        <option key={role._id} value={role._id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      {...register(field.key)}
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

export default UserActionForm;
