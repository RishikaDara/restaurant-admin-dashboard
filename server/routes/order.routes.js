const router = require("express").Router();
const orderController = require("../controllers/order.controller");

// GET all orders
router.get("/", orderController.getOrders);

// GET single order by ID
router.get("/:id", orderController.getOrderById);

// CREATE order
router.post("/", orderController.createOrder);

// UPDATE order status
router.patch("/:id/status", orderController.updateStatus);

module.exports = router;
