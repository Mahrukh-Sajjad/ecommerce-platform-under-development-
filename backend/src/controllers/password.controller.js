const User = require("../models/user.models");
const otpGenerator = require("otp-generator");
const sendEmail = require("../../helper/send_email.helper");
const OTP = require("../models/otp.models");
const bcrypt = require("bcrypt");
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "plz provide email",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    //Generate otp
    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
      digits: true,
    });
    //send otp
    try {
      await sendEmail(email, "otp verification for gmail", otp);
    } catch (error) {
      console.log("error:", error);
    }

    //save otp in db
    await OTP.create({ email, otp });
    return res.status(200).json({
      success: true,
      message: "Otp sent successfully",
    });
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;
    if (!email || !otp || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "please enter all details",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "passwords do not match",
      });
    }

    //Find OTP
    const otpRecord = await OTP.findOne({ email }).sort({ createdAt: -1 });

    if (!otpRecord) {
      return res.status(400).json({
        success: false,
        message: "otp not found",
      });
    }

    //validate otp
    if (otpRecord.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid otp",
      });
    }

    //hash newPassword
    const hashed = await bcrypt.hash(newPassword, 10);

    //update newPassword
    await User.findOneAndUpdate({ email }, { password: hashed });

    //Delete otp after successful reset
    await OTP.deleteMany({ email });

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
module.exports = { forgotPassword, resetPassword };
