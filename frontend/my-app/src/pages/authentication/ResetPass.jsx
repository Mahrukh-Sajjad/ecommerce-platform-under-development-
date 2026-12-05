import React from "react";
import { useForm } from "react-hook-form";
import myImage from "../../assets/authImage.png";
// import { Link } from "react-router-dom";
import "./ResetPass.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPass = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const submitHandler = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/admin/resetAdmPass",
        data,
      );
      console.log(response.data);
      if (response.data.success) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="resetPass-container text-white">
      <div className="resetPass-card flex flex-col gap-[70px] justify-center items-center ">
        <div className="image">
          <img src={myImage} alt="" className="h-[97px] w-[119px]" />
        </div>
        <div className="fields">
          <form
            onSubmit={handleSubmit(submitHandler)}
            className="flex flex-col gap-[30px] "
          >
            <div className="formGroup">
              <input
                type="email"
                placeholder="Enter your email"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm px-4 py-2"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="error-message">{errors.email.message}</p>
              )}
            </div>

            <div className="formGroup ">
              <input
                type="text"
                placeholder="Enter Otp"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm   "
                {...register("otp", {
                  required: "otp is required",
                })}
              />

              {errors.otp && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>
            <div className="formGroup ">
              <input
                id="password"
                type="password"
                placeholder="Enter new password"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm   "
                {...register("newPassword", {
                  required: "new Password is required",
                })}
              />

              {errors.newPassword && (
                <p className="error-message">{errors.newPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="login-button w-[300px] h-[45px] font-bold  bg-white text-blue-900 font-serif rounded-sm mb-1"
            >
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPass;
