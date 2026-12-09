import express from "express";
import {
    addStudent,
    deleteStudent,
    getProfile,
    getStudent,
    getStudents,
    loginStudent,
    registerStudent,
    updateStudent
} from "../controller/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/profile", authMiddleware, getProfile);
router.get("/", getStudents);
router.post("/", upload.single("file"), addStudent);
router.get("/:id", getStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;