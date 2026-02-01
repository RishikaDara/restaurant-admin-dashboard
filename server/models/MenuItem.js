const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      index: true
    },
    description: {
      type: String
    },
    category: {
      type: String,
      required: true,
      enum: ["Appetizer", "Main Course", "Dessert", "Beverage"]
    },
    price: {
      type: Number,
      required: true
    },
    ingredients: [String],
    isAvailable: {
      type: Boolean,
      default: true
    },
    preparationTime: {
      type: Number
    },
    imageUrl: {
      type: String
    }
  },
  { timestamps: true }
);

// text search index (for search API)
menuItemSchema.index({ name: "text", ingredients: "text" });

module.exports = mongoose.model("MenuItem", menuItemSchema);


