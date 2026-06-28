import mongoose from "mongoose";

export const connectDB = async () => {
  const url = process.env.MONGO_URL || "mongodb://localhost:27017/food-del";
  await mongoose.connect(url);
  console.log("✅ MongoDB connected:", url);
};
