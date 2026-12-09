import logger from "../utils/logger.js";

const errorHandler=(err,req,res,next)=>{
logger.error(err.message || "Internal server error", { stack: err.stack });
const statusCode=err.statusCode || 500;
res.status(statusCode).json({
    "message":err.message||"Internal server error",
    "success":false
})
}
export default errorHandler