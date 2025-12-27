import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/movie");
    console.log("mongodb connected successfully");
  } catch (err) {
    console.log("mongodb connection failed", err);
  }
};

export default connectDB;
