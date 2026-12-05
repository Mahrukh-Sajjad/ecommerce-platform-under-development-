import React from "react";
import { useForm } from "react-hook-form";
import myImage from "../../assets/authImage.png";

import "./Verify.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Verify = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const submitHandler = async (data) => {
    const email = localStorage.getItem("email");
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/admin/verAdmOtp",
        { email, ...data },
      );
      if (response.data.success) {
        localStorage.setItem("adminToken", response.data.token);
        const dashboardResponse = await axios.get(
          "http://localhost:3000/api/v1/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${response.data.token}`,
            },
          },
        );
        console.log(dashboardResponse.data);

        if (response.data.success) {
          toast.success("Admin logged in  successfully");
        }

        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };
  return (
    <div className="verify-container text-white">
      <div className="login-card flex flex-col gap-[70px] justify-center items-center ">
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
                type="text"
                placeholder="Enter OTP"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm  px-4 py-2  "
                {...register("otp", {
                  required: "otp is required",
                })}
              />

              {errors.otp && (
                <p className="error-message">{errors.otp.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="login-button w-[300px] h-[45px] font-bold  bg-white text-blue-900 font-serif rounded-sm mb-1"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Verify;
