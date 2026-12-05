import React from "react";
import { useForm } from "react-hook-form";
import myImage from "../../assets/authImage.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ForgetPass.css";

const ForgetPass = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const submitHandler = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/admin/admForgotPass",
        data,
      );

      if (response.data.success) {
        console.log(response.data.message);
        navigate("/resetPass");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  return (
    <div className="forgetPass-container text-white">
      <div className="forgetPass-card flex flex-col gap-[70px] justify-center items-center ">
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

            <button
              type="submit"
              className="forgetPass-button w-[300px] h-[45px] font-bold  bg-white text-blue-900 font-serif rounded-sm mb-1"
            >
              Send Otp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPass;
