import React from "react";
import { useForm } from "react-hook-form";
import myImage from "../../assets/authImage.png";
import { Link } from "react-router-dom";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const submitHandler = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/admin/admlogins",
        data,
      );
      console.log(response.data);
      if (response.data.success) {
        toast.success("Check your email to get otp");
        navigate("/verify");
      }
      localStorage.setItem("email", data.email);
    } catch (error) {
      const message = error.response?.data?.message;

      toast.error(message || "Something went wrong!");
    }
  };

  return (
    <div className="login-container text-white">
      <div className="login-card flex flex-col gap-[70px] justify-center items-center  ">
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
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm px-4 py-2 "
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="error-message">{errors.email.message}</p>
              )}
            </div>

            <div className="formGroup relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="border h-[45px] w-[300px] font-serif text-white placeholder:text-gray-50 text-sm rounded-sm py-2 pl-4 pr-10"
                {...register("password", {
                  required: "Password is required",
                })}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>

              {errors.password && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="login-button w-[300px] h-[45px] font-bold  bg-white text-blue-900 font-serif rounded-sm mb-1"
            >
              Send Otp
            </button>
          </form>
        </div>
        <Link to="/forgetPass" className="self-end ">
          <p>Forgot Password</p>
        </Link>
      </div>
    </div>
  );
};

export default Login;
