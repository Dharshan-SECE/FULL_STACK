import app from "./app.js";
import connectDB from "./config/db.js";

import { createServer } from "node:http";
import { Server } from "socket.io";

import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";
import corsOptions from "./config/cors.js";

const PORT = Number(process.env.PORT || 5000);

// Create HTTP server
const server = createServer(app);

//Attach Socket.io to the HTTP server
const io = new Server(server, {
    cors: corsOptions
});

io.use(socketAuth);

//When frontend connects
io.on("connection", (socket) => {
    logger.info("User connected", { socketId: socket.id });

    //When frontend disconnects
    socket.on("disconnect", () => {
        logger.info("User disconnected", { socketId: socket.id });
    });
})

//Start Backend
async function startServer() {
    await connectDB();

    server.listen(PORT, "0.0.0.0", () => {
        logger.info("Server is running", { port: PORT });
    });
}

startServer().catch((error) => {
    logger.error("Server startup failed", { stack: error.stack });
    process.exitCode = 1;
});