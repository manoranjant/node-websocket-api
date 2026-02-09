const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(express.json()); // parse JSON bodies

// --- REST API ---
app.get("/api/status", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// Example: create a room (optional)
const rooms = {};

app.post("/api/room", (req, res) => {
  const { roomName } = req.body;
  if (!roomName) return res.status(400).json({ error: "roomName required" });
  rooms[roomName] = [];
  res.json({ message: `Room ${roomName} created!` });
});

// --- HTTP server ---
const server = http.createServer(app);

// --- Socket.IO server ---
const io = new Server(server, {
  cors: { origin: "*" }, // dev-friendly
});

// --- Socket.IO events ---
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  // Join a room
  socket.on("joinRoom", (roomName) => {
    socket.join(roomName);
    console.log(`📌 Socket ${socket.id} joined room ${roomName}`);
    socket.to(roomName).emit("message", `User ${socket.id} joined the room`);
  });

  // Handle chat messages
  socket.on("message", ({ room, text }) => {
    console.log(`📨 Message from ${socket.id} in ${room}: ${text}`);
    // Broadcast to room or all
    if (room) {
      socket.to(room).emit("message", { user: socket.id, text });
    } else {
      io.emit("message", { user: socket.id, text });
    }
  });

  socket.on("disconnect", (reason) => {
    console.log("🔴 Client disconnected:", socket.id, "Reason:", reason);
  });

  // log all events for debugging
  socket.onAny((event, ...args) => {
    console.log(`📡 Event: ${event}`, args);
  });
});

// --- Start server ---
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
