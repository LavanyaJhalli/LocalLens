import jwt from "jsonwebtoken";

export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    const token = socket.handshake.auth?.token;

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.join(`user:${decoded.id}`);

        if (decoded.role === "admin") {
          socket.join("admins");
        }
      } catch (_error) {
        console.log(`Socket auth failed for ${socket.id}`);
      }
    }

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
}
