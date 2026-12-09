import axios from "axios";

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");
const API_URL = `${API_BASE_URL}/api/students`;

//GET - get all students
export const getStudents=async()=>{
    const response=await axios.get(API_URL,{withCredentials:true});
    return response.data;
};

//POST - add student
export const addStudent=async(student)=>{
    const response=await axios.post(API_URL,student,{withCredentials:true});
    return response.data;
};

//PUT - update student 
export const updateStudent=async(id,student)=>{
    const response=await axios.put(`${API_URL}/${id}`,student,{withCredentials:true});
    return response.data;
};

//DELETE - delete student
export const deleteStudent=async(id)=>{
    const response=await axios.delete(`${API_URL}/${id}`,{withCredentials:true});
    return response.data;
};

//Register student
export const registerStudent=async(student)=>{
    const response=await axios.post(`${API_URL}/register`,student,{withCredentials:true});
    return response.data;
}

export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,
        {withCredentials:true}
    );
    return response.data;
};
//get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`,
        {withCredentials:true});
        return response.data;
}

//AI
export const ai = async(question)=>{
    const response = await axios.post(`${API_BASE_URL}/api/ai/ask`, {question},{withCredentials:true})
    return response.data
}