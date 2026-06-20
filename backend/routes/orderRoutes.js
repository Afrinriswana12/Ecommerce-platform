const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

// Customer routes
router.post("/", protect, placeOrder);

router.get("/", protect, getMyOrders);

// Admin routes
router.get("/all", protect, getAllOrders);

router.put("/:id", protect, updateOrderStatus);

module.exports = router;