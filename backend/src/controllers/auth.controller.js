const otpGenerator = require("otp-generator");
const sendEmail = require("../../helper/send_email.helper");
const OTP = require("../models/otp.models");
const User = require("../models/user.models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { MdGeneratingTokens } = require("react-icons/md");

// send otp route
const sendOtp = async (req, res) => {
  try {
    //fetch email
    const { email } = req.body;
    //validate
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "please provide email",
      });
    }

    //Check is user already exists

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "Already Registered, Please login to continue",
      });
    }

    //make otp

    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
      digits: true,
    });

    //send otp on mail
    try {
      await sendEmail(email, "otp verification for gmail", otp);
    } catch (error) {
      console.log("error:", error);
    }

    //save in db
    await OTP.create({ email, otp });

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log("error is :", error);
    return res.status(500).json({
      success: false,
      message: "internal server error in sending otp",
    });
  }
};

//signup
const signup = async (req, res) => {
  try {
    //fetch data from client
    const { name, email, password, otp } = req.body;
    if (!email || !name || !password || !otp) {
      return res.status(400).json({
        success: false,
        message: "plz provide all details",
      });
    }

    //is user already exists
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "user already registered with us , plz sign in",
      });
    }

    //validation on otp
    const otpRes = await OTP.findOne({ email }).sort({ createdAt: -1 });
    if (!otpRes) {
      return res.status(404).json({
        success: false,
        message: "otp expired, please send again",
      });
    }

    if (otp !== otpRes.otp) {
      return res.status(400).json({
        success: false,
        message: "invalid otp",
      });
    }

    //hashed
    const hashedPassword = await bcrypt.hash(password, 10);

    //save user in db
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(200).json({
      success: true,
      message: "Signup Successfully",
    });
  } catch (error) {
    console.log("error is :", error);
    return res.status(500).json({
      success: false,
      message: "internal server error ",
    });
  }
};

//login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //validate user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found!",
      });
    }
    //validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }
    //create token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

    //send cookie that has token in it in response
    res.cookie("token", token, { httpOnly: true });

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.log("error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

//me
const me = async (req, res) => {
  try {
    const user = await User.findById(req.user);
    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.log("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
module.exports = { sendOtp, signup, login, me, logout };
