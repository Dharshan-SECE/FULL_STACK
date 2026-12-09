import request from "supertest";
import app from "../app.js";
import { clearTestDB, closeTestDB, connectTestDB } from "./setup.js";

beforeAll(async () => {
    await connectTestDB();
});
beforeEach(async () => {
    await clearTestDB();
});
afterAll(async () => {
    await closeTestDB();
});

describe("API routes", () => {
    test("GET students", async () => {
        const response = await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
    });

    test("GET health check", async () => {
        const response = await request(app).get("/health");
        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("POST students creates records without exposing passwords", async () => {
        const response = await request(app)
            .post("/api/students")
            .send({
                name: "Test Student",
                email: "student@example.test",
                department: "Computer Science",
                age: 20
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.student).not.toHaveProperty("password");
    });

    test("Registration creates a student account without exposing its password", async () => {
        const registration = await request(app)
            .post("/api/students/register")
            .send({
                name: "Test Student",
                email: "registered@example.test",
                department: "Computer Science",
                age: 20,
                password: "test-password"
            });
        const students = await request(app).get("/api/students");

        expect(registration.statusCode).toBe(201);
        expect(students.body[0].role).toBe("student");
        expect(students.body[0]).not.toHaveProperty("password");
    });

    test("GET profile requires authentication", async () => {
        const response = await request(app).get("/api/students/profile");
        expect(response.statusCode).toBe(401);
    });

    test("POST AI question validates input", async () => {
        const response = await request(app).post("/api/ai/ask").send({});
        expect(response.statusCode).toBe(400);
    });
});