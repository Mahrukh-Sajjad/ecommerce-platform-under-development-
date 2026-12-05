import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";

const RoleActionForm = () => {
  const {
    dashUser,
    setDashUser,
    isMenuOpen,
    setIsMenuOpen,
    actionFormMode,
    selectedData,
    allPermissions,
    setAllPermissions,
  } = useOutletContext();

  const navigate = useNavigate();

  const [permissionsLoaded, setPermissionsLoaded] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);

  const [selectedPermissions, setSelectedPermissions] = useState(
    selectedData?.Permissions || [],
  );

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

  // Fetch all permissions
  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/admin/getAllPermissions",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setAllPermissions(response.data.allPermissions);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPermissions();
  }, []);

  // Populate edit form
  useEffect(() => {
    if (actionFormMode === "edit" && selectedData) {
      reset({
        name: selectedData.name,
      });

      setSelectedPermissions(selectedData.Permissions || []);
    } else if (actionFormMode === "add") {
      reset({ name: "" });
      setSelectedPermissions([]);
    }
  }, [actionFormMode, selectedData, reset]);

  // Permission check
  const permissions = dashUser?.role?.Permissions || [];

  const requiredPermission =
    actionFormMode === "add" ? "roles.create" : "roles.edit";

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

  // Group permissions
  const permissionGroups = {
    Users: allPermissions.filter((p) => p.startsWith("users.")),
    Roles: allPermissions.filter((p) => p.startsWith("roles.")),
    Products: allPermissions.filter((p) => p.startsWith("product.")),
    Orders: allPermissions.filter((p) => p.startsWith("orders.")),
    Categories: allPermissions.filter((p) => p.startsWith("category.")),
  };

  // Select / deselect permission
  const handlePermissionChange = (permission) => {
    setSelectedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((item) => item !== permission)
        : [...prev, permission],
    );
  };

  // Submit
  const submitHandler = async (data) => {
    try {
      const payload = {
        ...data,
        Permissions: selectedPermissions,
      };

      let response;

      if (actionFormMode === "add") {
        response = await axios.post(
          "http://localhost:3000/api/v1/admin/createRole",
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
      } else {
        response = await axios.put(
          `http://localhost:3000/api/v1/admin/updateRole/${selectedData._id}`,
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
      }

      if (response.data.success) {
        toast.success(
          response.data.message ||
            (actionFormMode === "add"
              ? "Role created successfully"
              : "Role updated successfully"),
        );

        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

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
          <h1 className="text-xl font-semibold mb-2">Roles</h1>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Role Name
            </label>

            <input
              type="text"
              {...register("name")}
              placeholder="Enter role name"
              className="border border-gray-300 rounded-lg w-full p-2 outline-none focus:border-green-700"
            />

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowPermissions(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Manage Permissions
              </button>
            </div>
          </div>

          {selectedPermissions.length > 0 && (
            <div className="pt-3">
              <label className="text-sm font-medium text-gray-700">
                Selected Permissions
              </label>

              <div className="flex flex-wrap gap-2 pt-2">
                {selectedPermissions.map((permission) => (
                  <div
                    key={permission}
                    className="border border-green-800 bg-gray-200 p-1 rounded text-sm"
                  >
                    {permission}
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg mt-4"
          >
            {actionFormMode === "add" ? "Add" : "Save"}
          </button>
        </form>
      </div>

      {showPermissions && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3">
          <div className="bg-white rounded-xl p-5 w-full max-w-xl flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b">
              <div>
                <h1 className="font-medium text-lg pb-1">Manage Permissions</h1>

                <p className="text-sm text-gray-500 pb-3">
                  Select the permissions you want to assign to this role.
                </p>
              </div>

              <button
                type="button"
                className="text-2xl hover:text-gray-600"
                onClick={() => setShowPermissions(false)}
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {Object.entries(permissionGroups).map(([group, perms]) => (
                <div
                  key={group}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <h3 className="font-semibold text-gray-700 mb-3">
                    {group} Management
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {perms.map((permission) => (
                      <label
                        key={permission}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPermissions.includes(permission)}
                          onChange={() => handlePermissionChange(permission)}
                          className="accent-green-600 w-4 h-4"
                        />

                        {permission.split(".")[1]}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowPermissions(false)}
              className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg self-end"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleActionForm;
