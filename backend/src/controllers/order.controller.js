const Order = require("../models/orders.models");
const Product = require("../models/products.models");

const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    // Check if order items exist
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required",
      });
    }

    if (typeof shippingAddress !== "string" || !shippingAddress.trim()) {
      return res.status(400).json({
        success: false,
        message: "Shipping address is required",
      });
    }

    if (!["cod", "online"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Validate products
    for (const item of items) {
      if (
        !item.product ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product or quantity",
        });
      }

      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      if (product.status !== "active") {
        return res.status(400).json({
          success: false,
          message: `${product.name} is not available`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`,
        });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user,
      items: orderItems,
      totalAmount,
      shippingAddress: shippingAddress.trim(),
      paymentMethod,
    });

    // Notify connected admins
    req.io.emit("newOrder");

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create order",
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user })
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Your orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("Get my orders error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch your orders" });
  }
};

const getMyOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid order ID" });
    }
    const order = await Order.findOne({ _id: id, user: req.user }).populate(
      "items.product",
      "name price image",
    );
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Order fetched successfully", order });
  } catch (error) {
    console.error("Get my order error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch order" });
  }
};

const cancelMyOrder = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate order ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    // Find order belonging to logged-in user
    const order = await Order.findOne({
      _id: id,
      user: req.user,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Only pending orders can be cancelled
    if (order.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending orders can be cancelled",
      });
    }

    order.status = "cancelled";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("Cancel order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to cancel order",
    });
  }
};

module.exports = { createOrder, getMyOrders, getMyOrderById, cancelMyOrder };
