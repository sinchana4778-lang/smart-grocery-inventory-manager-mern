
const GroceryItem = require("../models/GroceryItem");

// Add Item
exports.addItem = async (req, res) => {

  try {

    const item = await GroceryItem.create(req.body);

    res.status(201).json({
      message: "Item added successfully",
      item
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// Get All Items
exports.getItems = async (req, res) => {

  try {

    const items = await GroceryItem.find();

    res.status(200).json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// Delete Item
exports.deleteItem = async (req, res) => {

  try {

    await GroceryItem.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Item deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// Update Item
exports.updateItem = async (req, res) => {

  try {

    const updatedItem = await GroceryItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Item updated",
      updatedItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

