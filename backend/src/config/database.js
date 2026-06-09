const dns = require("dns");
const mongoose = require("mongoose");
const MONGODB_URL = process.env.MONGODB_URL;
const { User } = require("../models");
const { passwordUtils } = require("../utils/passwordUtils");
const connectToDatabase = async () => {
  if (!MONGODB_URL) {
    throw new Error("MONGODB_URL is not defined. Please set this environment variable.");
  }

  if (MONGODB_URL.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  try {
    await mongoose.connect(MONGODB_URL);
    const user = await User.findOne({ email:"admin.pr@example.com" });
    if (!user) {
      await User.create({
        name: "Admin User",
        email: "admin.pr@example.com",
        password: await passwordUtils.passwordHash("Pass@1234"),
      });
    }
    console.log("Connected to MongoDB successfully!");
  } catch (error) {
    if (error.code === "ECONNREFUSED" && error.syscall === "querySrv") {
      console.error("MongoDB SRV DNS resolution failed. Check your network/DNS or use a standard mongodb:// Atlas connection string.");
    }
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};

module.exports = { connectToDatabase };
