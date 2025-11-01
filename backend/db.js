require("dotenv").config();
const mongoose = require("mongoose");
const URL = process.env.DB_URL;

const connectToMongoose = async () => {
    try {
      await mongoose.connect(URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("✅ MongoDB connected successfully");
    } catch (error) {
      console.error("❌ MongoDB connection failed:", error.message);
    }
  };

module.exports = connectToMongoose;