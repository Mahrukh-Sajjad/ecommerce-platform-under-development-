import React from "react";
import { useForm } from "react-hook-form";
import myImage from "../../assets/authImage.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./ChangePass.css";

const ChangePass = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const submitHandler = async (data) => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await axios.post(
        "http://localhost:3000/api/v1/admin/change-password",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (response.data.success) {
        console.log(response.data.message);
        reset();
        navigate("/login");
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  return (
    <div className="ChangePass-container text-white">
      <div className="ChangePass-card flex flex-col gap-[70px] justify-center items-center ">
        <div className="image">
          <img src={myImage} alt="" className="h-[97px] w-[119px]" />
        </div>
        <div className="fields">
          <form
            onSubmit={handleSubmit(submitHandler)}
            className="flex flex-col gap-[30px] "
          >
            <div className="formGroup ">
              <input
                id="password"
                type="password"
                placeholder="Enter your  old password"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm  px-4 py-2 "
                {...register("oldPassword", {
                  required: "Password is required",
                })}
              />

              {errors.oldPassword && (
                <p className="error-message">{errors.oldPassword.message}</p>
              )}
            </div>
            <div className="formGroup ">
              <input
                id="password"
                type="password"
                placeholder="Enter your  new password"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm px-4 py-2  "
                {...register("newPassword", {
                  required: "Password is required",
                })}
              />

              {errors.newPassword && (
                <p className="error-message">{errors.newPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="changePass-button w-[300px] h-[45px] font-bold  bg-white text-blue-900 font-serif rounded-sm mb-1"
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePass;
