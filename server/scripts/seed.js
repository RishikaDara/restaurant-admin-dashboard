require("dotenv").config();
const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");
const Order = require("../models/Order");
const connectDB = require("../config/db");

// Connect to MongoDB
connectDB();

// Sample data
const seedData = async () => {
  try {
    await MenuItem.deleteMany();
    await Order.deleteMany();

    const menuItems = await MenuItem.insertMany([
      { name: "Veg Spring Roll", category: "Appetizer", price: 120, ingredients: ["Cabbage","Carrot"], isAvailable: true },
      { name: "Chicken Wings", category: "Appetizer", price: 200, ingredients: ["Chicken","Spices"], isAvailable: true },
      { name: "Paneer Butter Masala", category: "Main Course", price: 250, ingredients: ["Paneer","Butter"], isAvailable: true },
      { name: "Dal Tadka", category: "Main Course", price: 180, ingredients: ["Dal","Spices"], isAvailable: true },
      { name: "Margherita Pizza", category: "Main Course", price: 300, ingredients: ["Cheese","Tomato"], isAvailable: true },
      { name: "Chocolate Brownie", category: "Dessert", price: 150, ingredients: ["Chocolate","Flour"], isAvailable: true },
      { name: "Gulab Jamun", category: "Dessert", price: 100, ingredients: ["Milk","Sugar"], isAvailable: true },
      { name: "Lassi", category: "Beverage", price: 80, ingredients: ["Yogurt","Sugar"], isAvailable: true },
      { name: "Coffee", category: "Beverage", price: 90, ingredients: ["Coffee Beans","Milk"], isAvailable: true },
      { name: "French Fries", category: "Appetizer", price: 120, ingredients: ["Potato","Salt"], isAvailable: true },
    ]);

    await Order.insertMany([
      {
        orderNumber: "ORD-1001",
        items: [{ menuItem: menuItems[0]._id, quantity: 2, price: 240 }],
        totalAmount: 240,
        status: "Pending",
        customerName: "Alice",
        tableNumber: 1
      },
      {
        orderNumber: "ORD-1002",
        items: [{ menuItem: menuItems[2]._id, quantity: 1, price: 250 }],
        totalAmount: 250,
        status: "Preparing",
        customerName: "Bob",
        tableNumber: 2
      },
      {
        orderNumber: "ORD-1003",
        items: [{ menuItem: menuItems[3]._id, quantity: 3, price: 540 }],
        totalAmount: 540,
        status: "Ready",
        customerName: "Charlie",
        tableNumber: 3
      },
    ]);

    console.log("Database seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();




