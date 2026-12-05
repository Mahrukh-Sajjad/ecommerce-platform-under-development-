const adminUser = require("../../models/adminUser.models");
const products = require("../../models/products.models");
const orders = require("../../models/orders.models");
const getAdminStats = async (req, res) => {
  try {
    const adminUserCount = await adminUser.countDocuments();
    const productsCount = await products.countDocuments();
    const ordersCount = await orders.countDocuments();

    res.status(200).json({
      success: true,
      stats: {
        adminUser: adminUserCount,
        products: productsCount,
        orders: ordersCount,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to fetch dashboard stats",
    });
  }
};

module.exports = getAdminStats;
