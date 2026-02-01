const MenuItem = require("../models/MenuItem");

// GET all menu items (with optional filters)
exports.getMenu = async (req, res) => {
  try {
    const { category, available } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (available) filter.isAvailable = available === "true";

    const items = await MenuItem.find(filter);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// SEARCH menu items
exports.searchMenu = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    const results = await MenuItem.find({ $text: { $search: q } });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE menu item
exports.createMenu = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE menu item
exports.updateMenu = async (req, res) => {
  try {
    const updatedItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE menu item
exports.deleteMenu = async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Menu item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// TOGGLE availability
exports.toggleAvailability = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    item.isAvailable = !item.isAvailable;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

