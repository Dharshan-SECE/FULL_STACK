import mongoose from "mongoose";
import logger from "../utils/logger.js";

async function connectDB() {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL environment variable is required");
    }

    try{
        await mongoose.connect(process.env.MONGO_URL);

        logger.info("MongoDB connected successfully");
    }catch(error){
        logger.error("Database connection failed", { stack: error.stack });
        throw error;
    }
}


export default connectDB;