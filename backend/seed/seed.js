import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    // Remove old users
    await User.deleteMany();

    // Create default admin
    const adminPassword = bcrypt.hashSync("123456", 10);
    await User.create({
      name: "Admin User",
      email: "admin@army.com",
      password: adminPassword,
      isAdmin: true,
    });

    console.log("✅ Default admin user created successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
