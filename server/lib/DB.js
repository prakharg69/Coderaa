import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
export const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};