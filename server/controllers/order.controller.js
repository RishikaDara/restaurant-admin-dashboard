const Order = require("../models/Order");

// GET all orders (with pagination + status filter)
exports.getOrders = async (req, res) => {
  try {
    const { status, page = 1 } = req.query;
    const limit = 5;

    const filter = status ? { status } : {};

    const orders = await Order.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("items.menuItem");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "items.menuItem"
    );
    res.json(order);
  } catch (err) {
    res.status(404).json({ message: "Order not found" });
  }
};

// CREATE order
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE order status
exports.updateStatus = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
