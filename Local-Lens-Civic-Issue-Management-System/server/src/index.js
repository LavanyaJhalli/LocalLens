import http from "http";
import dotenv from "dotenv";
import { Server } from "socket.io";
import app from "./app.js";
import connectDatabase from "./config/db.js";
import { registerSocketHandlers } from "./socket/index.js";

dotenv.config();

async function startServer() {
  try {
    const port = process.env.PORT || 5000;
    const server = http.createServer(app);
    const io = new Server(server, {
      cors: {
        origin: process.env.CLIENT_URL,
        credentials: true
      }
    });

    app.set("io", io);

    registerSocketHandlers(io);
    await connectDatabase();

    server.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:");
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
