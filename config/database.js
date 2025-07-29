import mongoose from "mongoose";


let connected = false;
export const connectDB = async () => {
  mongoose.set("strictQuery", true);

  // if the database is already connected, return
  if(connected) {
    console.log("MongoDB is already connected");
    return;
  }

  // Connect to MongoDB
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    connected = true;
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}