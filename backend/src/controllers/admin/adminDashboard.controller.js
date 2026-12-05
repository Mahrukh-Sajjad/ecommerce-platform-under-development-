const adminDashboard = (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Welcome to admin dashboard",
      admin: req.user,
    });
  } catch (error) {
    console.log("error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = adminDashboard;
