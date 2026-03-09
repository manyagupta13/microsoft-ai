import "dotenv/config";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.COSMOSDB_MONGO_URI || process.env.MONGO_URI || process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("Missing database URI. Set COSMOSDB_MONGO_URI (recommended) or MONGO_URI/MONGODB_URI in Backend/.env");
    }

    await mongoose.connect(uri);
    console.log("Database Connected (Azure Cosmos DB Mongo API compatible)");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;
