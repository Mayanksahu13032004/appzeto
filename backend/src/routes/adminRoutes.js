const express = require("express");
const router = express.Router();

const { dashboard } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ADMIN DASHBOARD
router.get("/dashboard", protect, adminOnly, dashboard);

module.exports = router;
