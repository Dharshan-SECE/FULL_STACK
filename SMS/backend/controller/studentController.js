import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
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
    if(!student){
      return res.status(400).json({
        message: "Failed to create student"
      });
    }else{
      return  res.status(201).json({
        message: "Student created successfully",student
      });
    }
  }catch (err) {
    res.status(500).json({ message: err.message });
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
    res.status(500).json({ message: err.message });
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
    res.status(400).json({ message: err.message });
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
    res.status(500).json({ message: err.message });
  }
};


//Register in DB
export const registerStudent = async (req, res) => {
  try{

    const hashedPassword = await bcrypt.hash(req.body.password, 10)

    const student = await Student.create({
      name : req.body.name,
      email : req.body.email,
      department : req.body.department,
      age : req.body.age,
      password : hashedPassword,
      role : "admin"
    })
    res.status(201).json({
      message : "Student registered successfully",
    })
  }catch(error){
    res.status(500).json({
      message : error.message
    })
  }
}

//Student Login
export const loginStudent = async (req,res) => {
  try {
    const student = await Student.findOne({email: req.body.email}).select("+password")

    if(!student){
      return res.status(404).json({
        message: "Student not found"
      })
    }

    const isMatch = await bcrypt.compare( req.body.password, student.password)
    
    if(!isMatch){
      return res.status(401).json({
        message : "Invalid Password"
      })
    }
    
    //Create JWT token
    const token = jwt.sign({ id: student._id, name: student.name, role: student.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    //Store token in HTTPOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.json({
      success: true,
      message: "Login successful"
    })
    
  }catch(error){
  console.log("Login error:", error.message);

  return res.status(500).json({
    message: error.message
  });
  }
}

//Get profile
export const getProfile = async (req,res) => {
  try{

    const student = await Student.findById(req.user.id).select("-password")

    res.json({
      success: true,
      student
    })

  }catch(error){

    return res.status(500).json({
      message: error.message
    })

  }
}