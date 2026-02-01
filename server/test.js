require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB!");
    process.exit();
  })
  .catch(err => {
    console.error("Connection failed:", err);
    process.exit(1);
  });

