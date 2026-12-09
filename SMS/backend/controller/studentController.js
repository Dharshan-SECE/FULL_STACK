import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    logger.error("Failed to fetch students", { stack: err.stack });
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

// POST - Add student
export const addStudent = async (req, res) => {
  try {
    let imageUrl = "";
    let imagePublicId = "";
    if(req.file){
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });
    return res.status(201).json({
      message: "Student created successfully",
      student
    });
  }catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: "Invalid student data" });
    }

    if (err.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    logger.error("Failed to create student", { stack: err.stack });
    res.status(500).json({ message: "Failed to create student" });
  }
}

// GET one student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (err) {
    const isInvalidId = err.name === "CastError";
    logger.error("Failed to fetch student", { stack: err.stack });
    res.status(isInvalidId ? 400 : 500).json({
      message: isInvalidId ? "Invalid student ID" : "Failed to fetch student"
    });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
  res.status(200).json(student);
  } catch (err) {
    const isInvalidInput = ["CastError", "ValidationError"].includes(err.name);
    logger.error("Failed to update student", { stack: err.stack });
    res.status(isInvalidInput ? 400 : 500).json({
      message: isInvalidInput ? "Invalid student data" : "Failed to update student"
    });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    const isInvalidId = err.name === "CastError";
    logger.error("Failed to delete student", { stack: err.stack });
    res.status(isInvalidId ? 400 : 500).json({
      message: isInvalidId ? "Invalid student ID" : "Failed to delete student"
    });
  }
};


//Register in DB
export const registerStudent = async (req, res) => {
  try{
    const { name, email, department, age, password } = req.body;
    if (!name || !email || !department || !age || typeof password !== "string" || !password) {
      return res.status(400).json({
        message: "Name, email, department, age, and password are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await Student.create({
      name,
      email,
      department,
      age,
      password: hashedPassword
    })
    res.status(201).json({
      message : "Student registered successfully",
    })
  }catch(error){
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    logger.error("Failed to register student", { stack: error.stack });
    return res.status(500).json({ message: "Unable to register student" });
  }
}

//Student Login
export const loginStudent = async (req,res) => {
  try {
    if (typeof req.body.email !== "string" || typeof req.body.password !== "string") {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const student = await Student.findOne({email: req.body.email}).select("+password")

    if(!student || !student.password){
      return res.status(401).json({
        message: "Invalid email or password"
      })
    }

    const isMatch = await bcrypt.compare( req.body.password, student.password)
    
    if(!isMatch){
      return res.status(401).json({
        message : "Invalid email or password"
      })
    }
    
    //Create JWT token
    const token = jwt.sign({ id: student._id, name: student.name, role: student.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    //Store token in HTTPOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.json({
      success: true,
      message: "Login successful"
    })
    
  }catch(error){
  logger.error("Student login failed", { stack: error.stack });
  return res.status(500).json({
    message: "Unable to log in"
  });
  }
}

//Get profile
export const getProfile = async (req,res) => {
  try{

    const student = await Student.findById(req.user.id).select("-password")

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({
      success: true,
      student
    })

  }catch(error){
    logger.error("Failed to load student profile", { stack: error.stack });
    return res.status(500).json({
      message: "Unable to load student profile"
    })

  }
}