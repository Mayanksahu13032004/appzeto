const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

// GET ALL PRODUCTS
router.get("/", getProducts);

// GET SINGLE PRODUCT
router.get("/:id", getProduct);

// CREATE PRODUCT (ADMIN)
router.post(
  "/",
  protect,
  adminOnly,
  upload.array("images", 5),
  createProduct
);

// UPDATE PRODUCT (ADMIN)
router.put("/:id", protect, adminOnly, updateProduct);

// DELETE PRODUCT (ADMIN)
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
