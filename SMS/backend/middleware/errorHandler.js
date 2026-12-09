import logger from "../utils/logger.js";

const errorHandler=(err,req,res,next)=>{
logger.error(err.message || "Internal server error", { stack: err.stack });
if (res.headersSent) {
    return next(err);
}

const statusCode=err.statusCode || err.status || 500;
res.status(statusCode).json({
    "message":statusCode >= 500 ? "Internal server error" : err.message || "Request failed",
    "success":false
})
}
export default errorHandler