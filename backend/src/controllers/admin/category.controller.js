const Category = require("../../models/category.models");
const mongoose = require("mongoose");
const cloudinary = require("../../../config/cloudinary");

const createCategory = async (req, res) => {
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
    const { name, description, sortOrder, isActive } = req.body;

    // Required fields validation
    if (!name) {
      await cleanupImage();

      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Image validation
    if (!imageUploaded) {
      return res.status(400).json({
        success: false,
        message: "Category image is required",
      });
    }

    // Check existing category
    const existingCategory = await Category.findOne({
      name: name.trim(),
    });

    if (existingCategory) {
      await cleanupImage();

      return res.status(409).json({
        success: false,
        message: "Category already exists",
      });
    }

    // Create category
    const category = await Category.create({
      name: name.trim(),
      description: description?.trim() || "",
      image: {
        url: imageUploaded.url,
        public_id: imageUploaded.public_id,
      },
      sortOrder,
      isActive,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.log("Error in creating category:", error);

    // Cleanup uploaded image if category creation fails
    await cleanupImage();

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ sortOrder: 1 });
    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    console.log("error in getting all categories", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category fetched successfully",
      data: category,
    });
  } catch (error) {
    console.log("Error in getting category by id", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, image, sortOrder, isActive } = req.body;
    // Validate category ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }
    // Check if category exists
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    //Check duplicate name
    if (name && name.trim() !== category.name) {
      const existingCategory = await Category.findOne({
        name: name.trim(),
        _id: { $ne: id },
      });
      if (existingCategory) {
        return res.status(409).json({
          success: false,
          message: "Category with this name already exists",
        });
      }
      category.name = name.trim();
    }
    // Update fields only if provided
    if (description !== undefined) {
      category.description = description.trim();
    }
    if (image !== undefined) {
      category.image = image;
    }

    if (sortOrder !== undefined) {
      category.sortOrder = sortOrder;
    }

    if (isActive !== undefined) {
      category.isActive = isActive;
    }
    await category.save();
    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    console.log("Error in updating category", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate category ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Find category
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Delete category
    await Category.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete category error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
