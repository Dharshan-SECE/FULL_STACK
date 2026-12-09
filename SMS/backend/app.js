import "dotenv/config";
import express from "express"
import helmet from "helmet"
import errorHandler from "./middleware/errorHandler.js"
import studentRouter from "./route/studentRouter.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import aiRouter from "./route/aiRouter.js"
import corsOptions from "./config/cors.js"

const app = express()

app.use(helmet())
app.use(cors(corsOptions))

//read json data from request body
app.use(express.json())
app.use("/api/ai", aiRouter)

//Read cookies
app.use(cookieParser())

app.use("/api/students", studentRouter)

//simple API route
app.get("/api/student", (req,res)=>{
    res.json({
        "message":"student api"
    })
})

app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running"
    });
});

app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
}) 

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use(errorHandler)

export default app