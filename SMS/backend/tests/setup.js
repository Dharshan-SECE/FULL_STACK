import mongoose from "mongoose";

export const connectTestDB = async () => {
    const uri = process.env.MONGO_TEST_URL ?? "mongodb://127.0.0.1:27017/sms_test";
    const databaseName = decodeURIComponent(new URL(uri).pathname.slice(1));

    if (!databaseName.endsWith("_test")) {
        throw new Error("MONGO_TEST_URL must point to a database ending in _test");
    }

    await mongoose.connect(uri);
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
};