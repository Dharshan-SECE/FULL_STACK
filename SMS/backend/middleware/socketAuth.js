import jwt from "jsonwebtoken";

const socketAuth = (socket,next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie||"";

        const token = cookieHeader
        .split(";")
        .find((item) => item.trim().startsWith("token="))
        ?.split("=")[1];

        if(!token){
            return next(new Error("Authentication error: Token not found"));
        }

        //Verify JWT 
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = decoded;
        next();

    } catch (error) {
        next(new Error("invalid or explained token"));
    }
};
export default socketAuth;