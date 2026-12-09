import mongoose from "mongoose";
import logger from "../utils/logger.js";

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URL);

        logger.info("MongoDB connected successfully");
    }catch(error){
        logger.error("Database connection failed", { stack: error.stack });

        process.exit(1);
    }
}


export default connectDB;