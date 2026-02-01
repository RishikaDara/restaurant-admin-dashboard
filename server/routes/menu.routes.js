const router = require("express").Router();
const menuController = require("../controllers/menu.controller");

// GET all menu items
router.get("/", menuController.getMenu);

// SEARCH menu items
router.get("/search", menuController.searchMenu);

// CREATE menu item
router.post("/", menuController.createMenu);

// UPDATE menu item
router.put("/:id", menuController.updateMenu);

// DELETE menu item
router.delete("/:id", menuController.deleteMenu);

// TOGGLE availability
router.patch("/:id/availability", menuController.toggleAvailability);

module.exports = router;


