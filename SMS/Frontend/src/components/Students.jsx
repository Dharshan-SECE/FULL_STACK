import { useState, useEffect } from 'react'
import { Button } from "./ui/button";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from '../services/StudentAPI.jsx'

function Student(){
  const [students, setStudents] = useState([])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    age: ""
  })

  const [editId, setEditId] = useState(null)


//GET - Fetch all students
const fetchStudents = async () => {
  try {
    const data = await getStudents()
    setStudents(data)
  } catch (error) {
    console.error("Error fetching students:", error)
  }
}

useEffect(() => {
  let isMounted = true;

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      if (isMounted) {
        setStudents(data);
      }
    } catch (error) {
      if (isMounted) {
        console.error("Error fetching students:", error);
      }
    }
  };

  void loadStudents();

  return () => {
    isMounted = false;
  };
}, []);

//Handle input change
const handleChange = (e) =>{
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  }) ;
}

//Handle form submission
const handleSubmit = async (e) => {
  e.preventDefault();
  try{
    const studentData={
      ...formData,
      age :Number(formData.age)
    };
    if(editId){
      await updateStudent(editId,studentData)
      
      alert("Student updated successfully")
    }
    else{
      await addStudent(studentData);
      alert("Student added successfully");
    }
    setFormData({
      name: "",
      email: "",
      department: "",
      age: ""
    });
    setEditId(null);
    fetchStudents();
  }
  catch (error){
    console.log(error);
    alert("Error occurred while saving student data")
  }
};

//Handle Cancel
const handleCancel = () => {
  setEditId(null)
  setFormData({
    name: "",
    email: "",
    department: "",
    age: ""
  })
}
const handleEdit = (student) => {
  setEditId(student._id)
  setFormData({
    name: student.name,
    email: student.email,
    department: student.department,
    age: student.age
  })
}
const handleDelete = async (id) => {
  if(window.confirm("Are you sure you want to delete this student?")){
    try{
      await deleteStudent(id);
      fetchStudents();
      alert("Student deleted successfully");
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Error occurred while deleting student");
    }
  }
};

return(
  <div>
    <h2>{editId ? "Edit Student" : "Add Student"}</h2>
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <br></br>
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <br></br>
      <input
        type="text"
        name="department"
        placeholder="Enter Department"
        value={formData.department}
        onChange={handleChange}
        
        required
      />
      <br></br>
      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        value={formData.age}
        onChange={handleChange}
        required
        min = "18"
        max = "50"
      />
      <Button type="submit">{editId ? "Update Student" : "Add Student"}</Button>
      {editId && (
        <Button type="button" onClick={handleCancel}>
          Cancel Edit
        </Button>

      )}

      <hr/>
    <h2>Students List</h2>
    <table border="1" cellPadding="10">
      <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Department</th>
        <th>Age</th>
        <th>Actions</th>
      </tr>
      </thead>
    <tbody>
      {students.map((student) => (
        <tr key={student._id}>
          <td>{student.name}</td>
          <td>{student.email}</td>
          <td>{student.department}</td>
          <td>{student.age}</td>
          <td>
            <button onClick={() => handleEdit(student)}>Edit</button>
            <button onClick={() => handleDelete(student._id)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
    </table>
    </form>
  </div>
);

}
export default Student;