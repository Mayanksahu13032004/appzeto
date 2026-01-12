const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// CREATE ORDER (USER)
router.post("/", protect, createOrder);

// GET ALL ORDERS (ADMIN)
router.get("/", protect, adminOnly, getAllOrders);

// GET USER ORDERS
router.get("/user/:userId", protect, getUserOrders);

// UPDATE ORDER STATUS (ADMIN)
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
