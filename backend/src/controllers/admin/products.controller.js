const Product = require("../../models/products.models");
const Category = require("../../models/category.models");
const cloudinary = require("../../../config/cloudinary");

const createProduct = async (req, res) => {
  const imageUploaded = req.file?.cloudinary;

  const cleanupImage = async () => {
    if (imageUploaded?.public_id) {
      try {
        await cloudinary.uploader.destroy(imageUploaded.public_id);
      } catch (error) {
        console.log("Cloudinary cleanup error:", error);
      }
    }
  };

  try {
    const { name, category, price, stock, status, description } = req.body;

    // Required fields validation
    if (
      !name ||
      !description ||
      price === undefined ||
      price === "" ||
      stock === undefined ||
      stock === "" ||
      !category
    ) {
      await cleanupImage();

      return res.status(400).json({
        success: false,
        message: "All required fields are required",
      });
    }

    // Image validation
    if (!imageUploaded) {
      return res.status(400).json({
        success: false,
        message: "Product image is required",
      });
    }

    // Category validation
    const existingCategory = await Category.findOne({
      _id: category,
      isActive: true,
    });

    if (!existingCategory) {
      await cleanupImage();

      return res.status(400).json({
        success: false,
        message: "Selected category is inactive or does not exist",
      });
    }

    // Create product in MongoDB
    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      image: {
        url: imageUploaded.url,
        public_id: imageUploaded.public_id,
      },
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.log("Create product error:", error);

    // Delete uploaded image if product creation fails
    await cleanupImage();

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { category } = req.body;

    // Product check
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Category validation
    if (category) {
      const existingCategory = await Category.findOne({
        _id: category,
        isActive: true,
      });

      if (!existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Selected category is inactive or does not exist",
        });
      }
    }

    // Existing product data
    const updateData = { ...req.body };

    // New image selected?
    if (req.file) {
      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
        {
          folder: "admin-products",
        },
      );

      updateData.image = result.secure_url;
    }

    // Update product
    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.log("Update product error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Delete product error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      totalProducts: products.length,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Validate category ID
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Check if category exists and is active
    const category = await Category.findOne({
      _id: categoryId,
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Get active products from this category
    const products = await Product.find({
      category: categoryId,
      isActive: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      category: category.name,
      data: products,
    });
  } catch (error) {
    console.error("Get products by category error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  // getSingleProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
};
