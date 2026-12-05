const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
  },

  otp: {
    type: String,
    required: true,
    trim: true,
  },

  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
    expires: 10 * 60,
  },
});

const OTP = mongoose.model("OTP", otpSchema);

module.exports = OTP;
