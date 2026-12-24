import mongoose from "mongoose";

export async function connectDB() {
  const uri =
    process.env.MONGO_MODE === "atlas"
      ? process.env.ATLAS_MONGO_URI
      : process.env.LOCAL_MONGO_URI;

  if (!uri) {
    throw new Error("MongoDB connection URI is missing");
  }

  try {
    await mongoose.connect(uri, { autoIndex: true });
  } catch {
    throw new Error("Could not connect to MongoDB");
  }
  console.log("MongoDB connected");
}
