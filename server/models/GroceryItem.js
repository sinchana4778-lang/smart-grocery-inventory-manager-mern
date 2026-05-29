
const mongoose = require("mongoose");

const groceryItemSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  quantity: {
    type: Number,
    required: true
  },

  unit: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  minStock: {
    type: Number,
    required: true
  },

  expiryDate: {
    type: Date,
    required: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model(
  "GroceryItem",
  groceryItemSchema
);
