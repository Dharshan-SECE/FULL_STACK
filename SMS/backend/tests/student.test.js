import request from "supertest";
import app from "../app.js";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();
import { connectTestDB,clearTestDB,closeTestDB} from "./setup.js";
beforeAll(async () => {
    await connectTestDB();
});
beforeEach(async () => {await clearTestDB();});
afterAll(async () => {await closeTestDB();});

describe("Student API testing",()=>{
    test ("GET students",async () => {
        const response = await request (app)
        .get("/api/students");
        expect(response.statusCode).toBe(200);
    });
});