
const express = require("express");

const router = express.Router();

const {
  addItem,
  getItems,
  deleteItem,
  updateItem
} = require("../controllers/groceryController");


// Add Item
router.post("/add", addItem);

// Get Items
router.get("/", getItems);

// Delete Item
router.delete("/:id", deleteItem);

// Update Item
router.put("/:id", updateItem);

module.exports = router;
